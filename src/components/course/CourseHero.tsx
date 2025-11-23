import type { Course } from "@/src/types/course";
import { Text, View } from "react-native";

interface CourseHeroProps {
  course: Course;
}

export const CourseHero = ({ course }: CourseHeroProps) => (
  <View className="rounded-3xl bg-indigo-600 p-5 shadow-lg">
    <Text className="text-sm font-semibold uppercase tracking-wide text-white/80">
      {course.department}
    </Text>
    <Text className="mt-2 text-3xl font-bold text-white">{course.name}</Text>
    <Text className="mt-3 text-base text-white/90">{course.description}</Text>
    <View className="mt-4 flex-row flex-wrap gap-3">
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
