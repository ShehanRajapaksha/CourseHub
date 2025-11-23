import { Link } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { FlatList, RefreshControl, Text, View } from "react-native";

import { EmptyState } from "@/src/components/common/EmptyState";
import { ErrorState } from "@/src/components/common/ErrorState";
import { LoadingIndicator } from "@/src/components/common/LoadingIndicator";
import { SearchBar } from "@/src/components/common/SearchBar";
import { SectionHeader } from "@/src/components/common/SectionHeader";
import { CourseCard } from "@/src/components/course/CourseCard";
import { FilterPills } from "@/src/components/course/FilterPills";
import { useCourseStore } from "@/src/store/courseStore";
import { useFavoritesStore } from "@/src/store/favoritesStore";
import type { Course } from "@/src/types/course";

export default function CoursesScreen() {
  const courses = useCourseStore((state) => state.courses);
  const fetchAll = useCourseStore((state) => state.fetchAll);
  const isLoading = useCourseStore((state) => state.isLoading);
  const error = useCourseStore((state) => state.error);
  const hasInitialized = useCourseStore((state) => state.hasInitialized);
  const [query, setQuery] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState<string | undefined>();
  const [levelFilter, setLevelFilter] = useState<string | undefined>();
  const hasFetchedOnce = useRef(false);
  const favoriteCodes = useFavoritesStore((state) => state.favoriteCodes);
  const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite);

  useEffect(() => {
    if (hasFetchedOnce.current || hasInitialized) {
      return;
    }
    hasFetchedOnce.current = true;
    fetchAll();
  }, [fetchAll, hasInitialized]);

  const departments = useMemo(() => {
    const unique = new Set(courses.map((course) => course.department));
    return Array.from(unique).sort();
  }, [courses]);

  const levels = useMemo(() => {
    const unique = new Set(courses.map((course) => course.level));
    return Array.from(unique)
      .sort((a, b) => a - b)
      .map((level) => `Level ${level}`);
  }, [courses]);

  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      const normalizedQuery = query.trim().toLowerCase();
      const matchesQuery = normalizedQuery.length
        ? course.name.toLowerCase().includes(normalizedQuery) ||
          course.code.toLowerCase().includes(normalizedQuery) ||
          course.department.toLowerCase().includes(normalizedQuery)
        : true;

      const matchesDepartment = departmentFilter ? course.department === departmentFilter : true;
      const matchesLevel = levelFilter ? `Level ${course.level}` === levelFilter : true;

      return matchesQuery && matchesDepartment && matchesLevel;
    });
  }, [courses, query, departmentFilter, levelFilter]);

  const renderItem = useCallback(
    ({ item }: { item: Course }) => (
      <Link
        href={{ pathname: "/course/[courseCode]" as const, params: { courseCode: item.code } }}
        asChild
      >
        <CourseCard
          course={item}
          showFavoriteButton
          isFavorite={favoriteCodes.includes(item.code)}
          onToggleFavorite={() => toggleFavorite(item.code)}
        />
      </Link>
    ),
    [favoriteCodes, toggleFavorite]
  );

  return (
    <View className="flex-1 bg-gray-50 dark:bg-gray-950">
      <StatusBar style="light" />
      <FlatList
        data={filteredCourses}
        renderItem={renderItem}
        keyExtractor={(item) => item.code}
        contentContainerStyle={{ padding: 20, paddingBottom: 32 }}
        refreshControl={<RefreshControl refreshing={isLoading} onRefresh={fetchAll} />}
        ListHeaderComponent={
          <View className="mb-8">
            <Text className="text-sm font-semibold uppercase tracking-wide text-indigo-500">
              CourseHub
            </Text>
            <Text className="mt-2 text-3xl font-bold text-gray-900 dark:text-gray-100">
              Find the right course
            </Text>
            <Text className="mt-1 text-base text-gray-600 dark:text-gray-300">
              Discover courses and plan your reading list effortlessly.
            </Text>

            <View className="mt-6">
              <SearchBar value={query} onChangeText={setQuery} onClear={() => setQuery("")} />
            </View>

            <View className="mt-6">
              <SectionHeader title="Departments" subtitle="Filter by specialization" />
              <FilterPills
                options={departments}
                activeOption={departmentFilter}
                onSelect={setDepartmentFilter}
              />
            </View>

            <View className="mt-6">
              <SectionHeader title="Levels" subtitle="Pick your current level" />
              <FilterPills options={levels} activeOption={levelFilter} onSelect={setLevelFilter} />
            </View>
          </View>
        }
        ListEmptyComponent={
          isLoading ? (
            <LoadingIndicator label="Fetching courses" />
          ) : error ? (
            <ErrorState message={error} />
          ) : (
            <EmptyState title="No courses" message="Try adjusting your filters or search query." />
          )
        }
      />
    </View>
  );
}
