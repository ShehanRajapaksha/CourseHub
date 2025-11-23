import { fetchCourses } from "@/src/services/courseService";
import type { Course } from "@/src/types/course";
import { create } from "zustand";

interface CourseState {
  courses: Course[];
  isLoading: boolean;
  error: string | null;
  hasInitialized: boolean;
  fetchAll: () => Promise<void>;
}

export const useCourseStore = create<CourseState>((set, get) => ({
  courses: [],
  isLoading: false,
  error: null,
  hasInitialized: false,
  fetchAll: async () => {
    if (get().isLoading) {
      return;
    }

    set({ isLoading: true, error: null });

    try {
      const data = await fetchCourses();
      set({ courses: data, isLoading: false, hasInitialized: true });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to load courses";
      set({ error: message, isLoading: false, hasInitialized: true });
    }
  },
}));
