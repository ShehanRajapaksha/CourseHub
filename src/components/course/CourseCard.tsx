import { FavoriteButton } from "@/src/components/common/FavoriteButton";
import { useThemeStore } from "@/src/store/themeStore";
import type { Course } from "@/src/types/course";
import { formatCapacity, formatDuration, formatRating } from "@/src/utils/format";
import { memo } from "react";
import { Pressable, Text, View } from "react-native";

interface CourseCardProps {
  course: Course;
  onPress?: () => void;
  showFavoriteButton?: boolean;
  isFavorite?: boolean;
  onToggleFavorite?: () => void;
}

export const CourseCard = memo(
  ({ course, onPress, showFavoriteButton = false, isFavorite = false, onToggleFavorite }: CourseCardProps) => {
  const resolvedScheme = useThemeStore((state) => state.resolvedScheme);
  const favoriteTone = resolvedScheme === "dark" ? "onDark" : "onLight";
  return (
    <Pressable
      onPress={onPress}
      className="mb-4 rounded-3xl bg-white p-4 shadow-sm shadow-black/5 dark:bg-gray-900"
    >
      <View className="flex-row items-center justify-between">
        <View className="rounded-full bg-indigo-100 px-3 py-1 dark:bg-indigo-900/40">
          <Text className="text-xs font-medium text-indigo-600 dark:text-indigo-200">
            {course.department}
          </Text>
        </View>
        <View className="flex-row items-center gap-2">
          <Text className="text-sm font-semibold text-amber-500">
            {formatRating(course.rating)}
          </Text>
          {showFavoriteButton ? (
            <FavoriteButton isActive={isFavorite} onToggle={onToggleFavorite} tone={favoriteTone} />
          ) : null}
        </View>
      </View>

      <Text className="mt-3 text-xl font-semibold text-gray-900 dark:text-gray-100">
        {course.name}
      </Text>
      <Text className="mt-1 text-sm text-gray-500 dark:text-gray-400">{course.instructor}</Text>
      <Text className="mt-2 text-base text-gray-600 dark:text-gray-300" numberOfLines={3}>
        {course.description}
      </Text>

      <View className="mt-4 flex-row flex-wrap gap-2">
        <Badge label="Level" value={`L${course.level}`} />
        <Badge label="Semester" value={`S${course.semester}`} />
        <Badge label="Credits" value={course.credits} />
        <Badge label="Duration" value={formatDuration(course.durationWeeks)} />
        <Badge label="Capacity" value={formatCapacity(course.enrolledStudents, course.maxStudents)} />
      </View>
    </Pressable>
  );
  }
);

CourseCard.displayName = "CourseCard";

interface BadgeProps {
  label: string;
  value: string | number;
}

const Badge = ({ label, value }: BadgeProps) => (
  <View className="rounded-full border border-gray-200 px-3 py-1 dark:border-gray-700">
    <Text className="text-xs font-semibold uppercase tracking-tight text-gray-500 dark:text-gray-400">
      {label}
    </Text>
    <Text className="text-sm font-medium text-gray-900 dark:text-gray-100">{value}</Text>
  </View>
);
