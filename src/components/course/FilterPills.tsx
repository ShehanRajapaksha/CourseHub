import { memo } from "react";
import { Pressable, Text, View } from "react-native";

interface FilterPillsProps {
  options: string[];
  activeOption?: string;
  onSelect: (value?: string) => void;
}

export const FilterPills = memo(({ options, activeOption, onSelect }: FilterPillsProps) => {
  const normalizedOptions = ["All", ...options];

  return (
    <View className="flex-row flex-wrap gap-2">
      {normalizedOptions.map((option) => {
        const isActive = option === (activeOption ?? "All");
        return (
          <Pressable
            key={option}
            onPress={() => onSelect(option === "All" ? undefined : option)}
            className={`rounded-full border px-4 py-1.5 ${
              isActive
                ? "border-indigo-500 bg-indigo-500"
                : "border-gray-200 bg-transparent dark:border-gray-700"
            }`}
          >
            <Text
              className={`text-sm font-medium ${
                isActive ? "text-white" : "text-gray-600 dark:text-gray-300"
              }`}
            >
              {option}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
});

FilterPills.displayName = "FilterPills";
