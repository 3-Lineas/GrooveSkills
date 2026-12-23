# Tauri v2 React IPC Bridge, Events, Virtualized Lists & Testing

## 1. Atomic Bridge Action (`invoke` + `Valibot` + `apiAction`)

```ts
// src/actions/notes/create-note.action.ts
import { invoke } from "@tauri-apps/api/core";
import * as v from "valibot";
import { apiAction, type ActionResponse } from "@3lineas/groovepack/api-action";
import { noteRecordSchema } from "@/dtos/notes/note-record.dto";
import type { CreateNoteInput, NoteRecord } from "@/types/notes/note.type";

export async function createNoteAction(
  input: CreateNoteInput,
): Promise<ActionResponse<NoteRecord>> {
  return apiAction<NoteRecord>({
    apiCall: async () => {
      const rawResponse = await invoke<unknown>("create_note_command", { input });
      return v.parse(noteRecordSchema, rawResponse);
    },
  });
}
```

## 2. Dedicated Event Listener Hook (`listen` with Cleanup)

`useEffect` is permitted here solely because it synchronizes with Tauri's external event bus:

```ts
// src/pages/sync/hooks/use-sync-events.ts
import { useEffect } from "react";
import { listen } from "@tauri-apps/api/event";
import type { SyncCompletedPayload } from "@/types/sync/sync-completed-payload.type";

export function useSyncEvents(
  onCompleted: (payload: SyncCompletedPayload) => void,
): void {
  useEffect(() => {
    let active = true;
    let unlistenCallback: (() => void) | undefined;

    listen<SyncCompletedPayload>("sync:completed", (event) => {
      if (active) {
        onCompleted(event.payload);
      }
    }).then((unlisten) => {
      if (!active) {
        unlisten();
        return;
      }
      unlistenCallback = unlisten;
    });

    return () => {
      active = false;
      unlistenCallback?.();
    };
  }, [onCompleted]);
}
```

## 3. Mandatory `@tanstack/react-virtual` List Blueprint

```tsx
// src/pages/notes/components/notes-list.tsx
import { useRef } from "react";
import { useVirtualizer } from "@tanstack/react-virtual";
import type { NoteRecord } from "@/types/notes/note.type";

export interface NotesListProps {
  notes: NoteRecord[];
  onSelectNote: (noteId: string) => void;
}

export function NotesList({ notes, onSelectNote }: NotesListProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const rowVirtualizer = useVirtualizer({
    count: notes.length,
    getScrollElement: () => scrollContainerRef.current,
    estimateSize: () => 56,
    overscan: 6,
  });

  if (notes.length === 0) {
    return <p className="text-muted-foreground text-sm">Aún no tienes notas guardadas.</p>;
  }

  return (
    <div ref={scrollContainerRef} role="list" className="h-[520px] overflow-auto">
      <div style={{ height: rowVirtualizer.getTotalSize(), position: "relative" }}>
        {rowVirtualizer.getVirtualItems().map((virtualRow) => {
          const note = notes[virtualRow.index];
          return (
            <div
              key={note.id}
              role="listitem"
              style={{
                position: "absolute",
                top: 0,
                transform: `translateY(${virtualRow.start}px)`,
                width: "100%",
              }}
              className="grid grid-cols-[1fr_auto] items-center gap-2 border-b px-3 py-2"
              onClick={() => onSelectNote(note.id)}
            >
              <span className="truncate font-medium text-sm">{note.title}</span>
              <span className="text-muted-foreground text-xs">{note.updatedLabel}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
```

## 4. Vitest Testing with `mockIPC`

```ts
import { afterEach, describe, expect, it } from "vitest";
import { clearMocks, mockIPC } from "@tauri-apps/api/mocks";
import { createNoteAction } from "@/actions/notes/create-note.action";

afterEach(() => {
  clearMocks();
});

describe("createNoteAction", () => {
  it("returns parsed note record from Tauri command", async () => {
    mockIPC((command) => {
      if (command === "create_note_command") {
        return { id: "note-1", title: "Checklist", updatedLabel: "Ahora" };
      }
      return null;
    });

    const response = await createNoteAction({ title: "Checklist" });
    expect(response.success).toBe(true);
  });
});
```
