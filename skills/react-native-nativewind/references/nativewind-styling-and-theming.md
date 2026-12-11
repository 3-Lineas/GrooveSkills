# NativeWind v4+ Setup, Theming, `cssInterop` & Mobile Lists

## 1. `vars()` Semantic Theme & Dark Mode

```tsx
import { View, Text, Pressable } from "react-native";
import { colorScheme, vars } from "nativewind";

const brandTheme = vars({
  "--surface-primary": "#0f172a",
  "--text-on-primary": "#f8fafc",
});

export function ThemeBanner() {
  const { toggleColorScheme } = colorScheme;

  return (
    <View style={brandTheme} className="rounded-xl bg-white p-4 dark:bg-slate-900">
      <Text className="text-base font-semibold text-slate-900 dark:text-slate-100">
        Appearance
      </Text>
      <Pressable
        onPress={toggleColorScheme}
        accessibilityRole="button"
        className="mt-3 min-h-11 items-center justify-center rounded-lg bg-[--surface-primary] px-4 active:opacity-80"
      >
        <Text className="font-medium text-[--text-on-primary]">Toggle Theme</Text>
      </Pressable>
    </View>
  );
}
```

## 2. `cssInterop` for `react-native-svg` & `remapProps` for Lists

```tsx
import { FlatList } from "react-native";
import Svg, { Path } from "react-native-svg";
import { cssInterop, remapProps } from "nativewind";

cssInterop(Svg, {
  className: { target: "style", nativeStyleToProp: { width: true, height: true } },
});

cssInterop(Path, {
  className: { target: "style", nativeStyleToProp: { fill: true, stroke: true } },
});

export const StyledFlatList = remapProps(FlatList, {
  contentContainerClassName: "contentContainerStyle",
});
```
