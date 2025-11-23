import * as Linking from "expo-linking";
import { Stack, useLocalSearchParams } from "expo-router";
import { useCallback, useMemo } from "react";
import { ScrollView, Text, View } from "react-native";

import { ErrorState } from "@/src/components/common/ErrorState";
import { LoadingIndicator } from "@/src/components/common/LoadingIndicator";
import { CourseHero } from "@/src/components/course/CourseHero";
import { CourseInfoGrid } from "@/src/components/course/CourseInfoGrid";
import { ReadingList } from "@/src/components/course/ReadingList";
import { useCourseDetail } from "@/src/hooks/useCourseDetail";
import { useCourseStore } from "@/src/store/courseStore";
import { useFavoritesStore } from "@/src/store/favoritesStore";
import type { CourseDetail } from "@/src/types/course";

export default function CourseDetailScreen() {
  const { courseCode } = useLocalSearchParams<{ courseCode?: string }>();
  const course = useCourseStore((state) =>
    state.courses.find((item) => item.code === courseCode)
  );
  const { data, isLoading, error } = useCourseDetail({ courseCode });
  const favoriteCodes = useFavoritesStore((state) => state.favoriteCodes);
  const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite);

  const fallbackDetail: CourseDetail | null = course
    ? {
        id: 0,
        code: course.code,
        name: course.name,
        description: course.description,
        instructorName: course.instructor,
        instructorEmail: "",
        durationWeeks: course.durationWeeks,
        location: "",
        department: course.department,
        startDate: "",
        endDate: "",
        credits: course.credits,
        schedule: "",
        readingMaterials: [],
      }
    : null;

  const detail = data ?? fallbackDetail;

  const infoGrid = useMemo(() => {
    if (!detail) {
      return [];
    }
    return [
      { label: "Credits", value: `${detail.credits}` },
      { label: "Duration", value: `${detail.durationWeeks} weeks` },
      { label: "Schedule", value: detail.schedule || "TBA" },
      { label: "Location", value: detail.location || "TBA" },
      { label: "Start", value: detail.startDate || "TBA" },
      { label: "End", value: detail.endDate || "TBA" },
    ];
  }, [detail]);

  const isFavorite = courseCode ? favoriteCodes.includes(courseCode) : false;

  const handleContactInstructor = useCallback(() => {
    if (!detail?.instructorEmail) {
      return;
    }
    Linking.openURL(`mailto:${detail.instructorEmail}`);
  }, [detail?.instructorEmail]);

  const handleToggleFavorite = useCallback(() => {
    if (!courseCode) {
      return;
    }
    toggleFavorite(courseCode);
  }, [courseCode, toggleFavorite]);

  return (
    <View className="flex-1 bg-gray-50 dark:bg-gray-950">
      <Stack.Screen options={{ title: detail?.name || "Course detail" }} />
      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 32 }}>
        {course ? (
          <CourseHero
            course={course}
            isFavorite={isFavorite}
            onToggleFavorite={handleToggleFavorite}
          />
        ) : null}

        {isLoading && <LoadingIndicator label="Fetching detail" />}
        {error && !isLoading && <ErrorState message={error} />}

        {detail ? (
          <View className="mt-6 space-y-6">
            <View className="rounded-3xl bg-white p-5 shadow-sm shadow-black/5 dark:bg-gray-900">
              <Text className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                Overview
              </Text>
              <Text className="mt-2 text-base leading-6 text-gray-700 dark:text-gray-300">
                {detail.description}
              </Text>

              <View className="mt-4 rounded-2xl bg-indigo-50 p-4 dark:bg-indigo-900/40">
                <Text className="text-xs uppercase tracking-wide text-indigo-500 dark:text-indigo-200">
                  Instructor
                </Text>
                <Text className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                  {detail.instructorName}
                </Text>
                {detail.instructorEmail ? (
                  <Text
                    className="mt-1 text-sm text-indigo-600 dark:text-indigo-300"
                    onPress={handleContactInstructor}
                  >
                    {detail.instructorEmail}
                  </Text>
                ) : null}
              </View>
            </View>

            {infoGrid.length ? <CourseInfoGrid items={infoGrid} /> : null}

            <ReadingList materials={detail.readingMaterials} />
          </View>
        ) : null}
      </ScrollView>
    </View>
  );
}
