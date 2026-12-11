# Expo Router, Atomic Actions & Mobile Security Blueprints

## 1. Atomic Action with GroovePack (`src/actions/auth/sign-in.action.ts`)

```ts
import * as v from "valibot";
import { apiAction } from "@3lineas/groovepack/api-action";
import { saveSecureTokenAdapter } from "@/adapters/auth/save-secure-token.adapter";
import type { SignInPayload, AuthSession } from "@/types/auth/auth-session.type";

const signInResponseSchema = v.object({
  accessToken: v.string(),
  userId: v.string(),
});

export async function signInAction(payload: SignInPayload) {
  return apiAction(async () => {
    const response = await fetch("https://api.example.com/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const raw = await response.json();
    const session: AuthSession = v.parse(signInResponseSchema, raw);
    await saveSecureTokenAdapter("access_token", session.accessToken);
    return session;
  });
}
```

## 2. Secure Storage Adapter (`src/adapters/auth/save-secure-token.adapter.ts`)

```ts
import * as SecureStore from "expo-secure-store";

export async function saveSecureTokenAdapter(
  storageKey: string,
  tokenValue: string
): Promise<void> {
  if (!tokenValue.trim()) {
    throw new Error("Token value cannot be empty.");
  }
  await SecureStore.setItemAsync(storageKey, tokenValue, {
    keychainAccessible: SecureStore.AFTER_FIRST_UNLOCK,
  });
}
```
