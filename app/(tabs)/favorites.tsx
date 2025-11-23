import { Link } from "expo-router";
import { StatusBar } from "expo-status-bar";
import type { ReactElement } from "react";
import { useCallback, useEffect, useMemo } from "react";
import { FlatList, RefreshControl, Text, View } from "react-native";

import { EmptyState } from "@/src/components/common/EmptyState";
import { ErrorState } from "@/src/components/common/ErrorState";
import { LoadingIndicator } from "@/src/components/common/LoadingIndicator";
import { CourseCard } from "@/src/components/course/CourseCard";
import { useCourseStore } from "@/src/store/courseStore";
import { useFavoritesStore } from "@/src/store/favoritesStore";
import type { Course } from "@/src/types/course";

const FavoritesScreen = (): ReactElement => {
  const favoriteCodes = useFavoritesStore((state) => state.favoriteCodes);
  const isHydrated = useFavoritesStore((state) => state.isHydrated);
  const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite);
  const favoritesError = useFavoritesStore((state) => state.lastError);

  const courses = useCourseStore((state) => state.courses);
  const fetchAll = useCourseStore((state) => state.fetchAll);
  const isLoading = useCourseStore((state) => state.isLoading);
  const error = useCourseStore((state) => state.error);
  const hasInitialized = useCourseStore((state) => state.hasInitialized);

  useEffect(() => {
    if (!hasInitialized) {
      fetchAll();
    }
  }, [fetchAll, hasInitialized]);

  const favoriteCourses = useMemo(() => {
    if (!favoriteCodes.length || !courses.length) {
      return [];
    }

    const catalog = new Map(courses.map((course) => [course.code, course]));
    return favoriteCodes
      .map((code) => catalog.get(code))
      .filter((course): course is Course => Boolean(course));
  }, [courses, favoriteCodes]);

  const renderEmptyState = () => {
    if (!isHydrated || isLoading) {
      return <LoadingIndicator label="Loading favorites" />;
    }

    if (!favoriteCodes.length) {
      return (
        <EmptyState
          title="No favorites yet"
          message="Tap the heart icon on any course to save it to this list."
        />
      );
    }

    return <ErrorState message={error ?? favoritesError ?? "Unable to load saved courses"} />;
  };

  const renderItem = useCallback(
    ({ item }: { item: Course }) => (
      <Link
        href={{ pathname: "/course/[courseCode]" as const, params: { courseCode: item.code } }}
        asChild
      >
        <CourseCard
          course={item}
          showFavoriteButton
          isFavorite
          onToggleFavorite={() => toggleFavorite(item.code)}
        />
      </Link>
    ),
    [toggleFavorite]
  );

  const contentPadding = favoriteCourses.length
    ? { padding: 20, paddingBottom: 32 }
    : { flexGrow: 1, padding: 20, justifyContent: "center" };

  return (
    <View className="flex-1 bg-gray-50 dark:bg-gray-950">
      <StatusBar style="light" />
      <FlatList
        data={favoriteCourses}
        keyExtractor={(item) => item.code}
        renderItem={renderItem}
        refreshControl={<RefreshControl refreshing={isLoading} onRefresh={fetchAll} />}
        contentContainerStyle={contentPadding}
        ListHeaderComponent={
          favoriteCourses.length ? (
            <View className="mb-6">
              <Text className="text-sm font-semibold uppercase tracking-wide text-indigo-500">
                Favorites
              </Text>
              <Text className="mt-2 text-3xl font-bold text-gray-900 dark:text-gray-100">
                Saved courses
              </Text>
              <Text className="mt-1 text-base text-gray-600 dark:text-gray-300">
                Quickly revisit the classes you care about most.
              </Text>
            </View>
          ) : null
        }
        ListEmptyComponent={<View className="flex-1 items-center justify-center gap-4">{renderEmptyState()}</View>}
      />
    </View>
  );
};

export default FavoritesScreen;
