import { Text, View } from "react-native";

interface CourseInfoGridProps {
  items: { label: string; value: string }[];
}

export const CourseInfoGrid = ({ items }: CourseInfoGridProps) => (
  <View className="mt-4 flex-row flex-wrap gap-3">
    {items.map((item) => (
      <View key={item.label} className="basis-[48%] rounded-2xl bg-gray-100 p-3 dark:bg-gray-800">
        <Text className="text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400">
          {item.label}
        </Text>
        <Text className="mt-1 text-base font-semibold text-gray-900 dark:text-gray-100">
          {item.value}
        </Text>
      </View>
    ))}
  </View>
);
