import { FavoriteButton } from "@/src/components/common/FavoriteButton";
import type { Course } from "@/src/types/course";
import { Text, View } from "react-native";

interface CourseHeroProps {
  course: Course;
  isFavorite?: boolean;
  onToggleFavorite?: () => void;
}

export const CourseHero = ({ course, isFavorite = false, onToggleFavorite }: CourseHeroProps) => (
  <View className="rounded-3xl bg-indigo-600 p-5 shadow-lg">
    <View className="flex-row items-start justify-between">
      <View className="flex-1 pr-3">
        <Text className="text-sm font-semibold uppercase tracking-wide text-white/80">
          {course.department}
        </Text>
        <Text className="mt-2 text-3xl font-bold leading-tight text-white">{course.name}</Text>
      </View>
      <FavoriteButton tone="onDark" isActive={isFavorite} onToggle={onToggleFavorite} />
    </View>
    <Text className="mt-4 text-base leading-relaxed text-white/90">{course.description}</Text>
    <View className="mt-5 flex-row flex-wrap gap-3">
      <HeroBadge label="Instructor" value={course.instructor} />
      <HeroBadge label="Credits" value={`${course.credits}`} />
      <HeroBadge label="Duration" value={`${course.durationWeeks} weeks`} />
    </View>
  </View>
);

interface HeroBadgeProps {
  label: string;
  value: string;
}

const HeroBadge = ({ label, value }: HeroBadgeProps) => (
  <View className="rounded-full bg-white/20 px-3 py-1">
    <Text className="text-xs font-semibold uppercase tracking-wide text-white/80">{label}</Text>
    <Text className="text-sm font-semibold text-white">{value}</Text>
  </View>
);
