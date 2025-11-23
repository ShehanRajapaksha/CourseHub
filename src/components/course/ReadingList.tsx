import { Text, View } from "react-native";

interface ReadingListProps {
  materials: string[];
}

export const ReadingList = ({ materials }: ReadingListProps) => (
  <View className="rounded-3xl bg-white p-4 shadow-sm shadow-black/5 dark:bg-gray-900 my-4">
    <Text className="text-lg font-semibold text-gray-900 dark:text-gray-100">Required Reading</Text>
    {materials.length === 0 ? (
      <Text className="mt-2 text-sm text-gray-500 dark:text-gray-400">
        No reading materials have been published yet.
      </Text>
    ) : (
      <View className="mt-3 space-y-3">
        {materials.map((item) => (
          <View key={item} className="flex-row items-start gap-3">
            <View className="mt-1 h-2 w-2 rounded-full bg-indigo-500" />
            <Text className="flex-1 text-base text-gray-700 dark:text-gray-300">{item}</Text>
          </View>
        ))}
      </View>
    )}
  </View>
);
