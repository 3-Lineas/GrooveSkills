---
name: react-native-nativewind
description: NativeWind v4+ styling, theming, dark mode, cssInterop/remapProps, safe areas, keyboard handling, FlashList virtualization, and accessible mobile UI patterns for React Native & Expo. TRIGGER when styling React Native components, configuring NativeWind/Tailwind, implementing dark mode, or building mobile lists and layouts.
---

# React Native UI & NativeWind v4+

## 1. NativeWind v4+ Core Rules
- **Root Setup**: Import `global.css` once at the top of `app/_layout.tsx` and configure `jsxImportSource: "nativewind"` in `babel.config.js` + `withNativeWind` in `metro.config.js`.
- **Zero `StyleSheet.create` Sprawl**: Use NativeWind `className` utilities as the primary styling mechanism. Reserve inline `style` strictly for dynamic animated values (`react-native-reanimated`) or `vars()`.
- **Semantic Tokens (`vars()`) & Dark Mode**:
  - Set `"userInterfaceStyle": "automatic"` in `app.json`.
  - Define semantic color tokens via CSS variables in `tailwind.config.js` and `vars()` for dynamic themes.
  - **Always** pair light and `dark:` classes explicitly (e.g., `bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100`). Control manual toggles via `colorScheme` from `nativewind`.
- **Third-Party & SVG Interop**:
  - Use `cssInterop(Component, { className: { target: "style", nativeStyleToProp: { ... } } })` for SVGs (`react-native-svg`) or third-party primitives.
  - Prefer lightweight `remapProps(FlatList, { contentContainerClassName: "contentContainerStyle" })` when only renaming style props.

## 2. Mobile Layout, Virtualization & Accessibility
- **Safe Areas & Keyboard**: Wrap screens with `SafeAreaView` (or `useSafeAreaInsets()`) and forms with `KeyboardAvoidingView` (`behavior={Platform.OS === "ios" ? "padding" : "height"}`).
- **Virtualized Lists**: Use `FlashList` (or `FlatList` with stable `keyExtractor`) for collections. Never render large arrays with `.map()` inside `ScrollView`.
- **Compact Item Rows**: Present entity lists as compact `View` grid `ItemGroup` / `Item` rows (`<= 3` columns, `<= 2` rows, minimal padding) instead of wide multi-column tables.
- **Touch Targets**: Ensure interactive `Pressable` elements have at least `44x44pt` hit areas (`min-h-11 min-w-11` or `hitSlop`) and `accessibilityRole` / `accessibilityLabel`.
- See [references/nativewind-styling-and-theming.md](./references/nativewind-styling-and-theming.md) for config, `vars()`, `cssInterop`, and `FlashList` examples.
