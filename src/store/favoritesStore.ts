import { getFavoriteCourseCodes, saveFavoriteCourseCodes } from "@/src/services/storageService";
import { create } from "zustand";

interface FavoritesState {
  favoriteCodes: string[];
  isHydrated: boolean;
  lastError: string | null;
  hydrate: () => Promise<void>;
  addFavorite: (courseCode: string) => Promise<void>;
  removeFavorite: (courseCode: string) => Promise<void>;
  toggleFavorite: (courseCode: string) => Promise<void>;
  isFavorite: (courseCode: string) => boolean;
}

export const useFavoritesStore = create<FavoritesState>((set, get) => ({
  favoriteCodes: [],
  isHydrated: false,
  lastError: null,
  hydrate: async () => {
    if (get().isHydrated) {
      return;
    }

    try {
      const storedCodes = await getFavoriteCourseCodes();
      set({ favoriteCodes: storedCodes, isHydrated: true, lastError: null });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to load favorites";
      set({ isHydrated: true, lastError: message });
    }
  },
  addFavorite: async (courseCode) => {
    const current = get().favoriteCodes;
    if (current.includes(courseCode)) {
      return;
    }

    const next = [...current, courseCode];
    set({ favoriteCodes: next, lastError: null });

    try {
      await saveFavoriteCourseCodes(next);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to update favorites";
      set({ favoriteCodes: current, lastError: message });
    }
  },
  removeFavorite: async (courseCode) => {
    const current = get().favoriteCodes;
    if (!current.includes(courseCode)) {
      return;
    }

    const next = current.filter((code) => code !== courseCode);
    set({ favoriteCodes: next, lastError: null });

    try {
      await saveFavoriteCourseCodes(next);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to update favorites";
      set({ favoriteCodes: current, lastError: message });
    }
  },
  toggleFavorite: async (courseCode) => {
    if (get().favoriteCodes.includes(courseCode)) {
      await get().removeFavorite(courseCode);
      return;
    }

    await get().addFavorite(courseCode);
  },
  isFavorite: (courseCode) => get().favoriteCodes.includes(courseCode),
}));

void useFavoritesStore.getState().hydrate();
