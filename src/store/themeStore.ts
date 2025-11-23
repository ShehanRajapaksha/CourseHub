import { storageService } from "@/src/services/storageService";
import { Appearance, type ColorSchemeName } from "react-native";
import { create } from "zustand";

const THEME_PREFERENCE_KEY = "@coursehub:theme-mode";

export type ThemeMode = "light" | "dark" | "system";

interface ThemeState {
  mode: ThemeMode;
  resolvedScheme: ColorSchemeName;
  isHydrated: boolean;
  hydrate: () => Promise<void>;
  setMode: (mode: ThemeMode) => Promise<void>;
}

const getResolvedScheme = (mode: ThemeMode, systemScheme: ColorSchemeName): ColorSchemeName => {
  if (mode === "system") {
    return systemScheme ?? "light";
  }
  return mode;
};

const applyScheme = (scheme: ColorSchemeName) => {
  const setter = (Appearance as typeof Appearance & {
    setColorScheme?: (value: ColorSchemeName) => void;
  }).setColorScheme;

  setter?.(scheme ?? "light");
};

const systemScheme = Appearance.getColorScheme() ?? "light";
applyScheme(systemScheme);

export const useThemeStore = create<ThemeState>((set, get) => ({
  mode: "system",
  resolvedScheme: systemScheme,
  isHydrated: false,
  hydrate: async () => {
    if (get().isHydrated) {
      return;
    }

    const savedMode = await storageService.getItem<ThemeMode>(THEME_PREFERENCE_KEY, "system");
    const latestSystem = Appearance.getColorScheme() ?? "light";
    const resolved = getResolvedScheme(savedMode, latestSystem);
    applyScheme(resolved);
    set({ mode: savedMode, resolvedScheme: resolved, isHydrated: true });
  },
  setMode: async (mode) => {
    const latestSystem = Appearance.getColorScheme() ?? "light";
    const resolved = getResolvedScheme(mode, latestSystem);
    applyScheme(resolved);
    set({ mode, resolvedScheme: resolved });
    await storageService.setItem(THEME_PREFERENCE_KEY, mode);
  },
}));

Appearance.addChangeListener(({ colorScheme }) => {
  const state = useThemeStore.getState();
  if (state.mode === "system") {
    const resolved = colorScheme ?? "light";
    applyScheme(resolved);
    useThemeStore.setState({ resolvedScheme: resolved });
  }
});
