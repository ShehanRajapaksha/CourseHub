import { Text, View } from "react-native";

interface EmptyStateProps {
  title: string;
  message: string;
}

export const EmptyState = ({ title, message }: EmptyStateProps) => (
  <View className="items-center rounded-3xl bg-white/60 p-6 dark:bg-gray-900/60">
    <Text className="text-lg font-semibold text-gray-900 dark:text-gray-100">{title}</Text>
    <Text className="mt-2 text-center text-base text-gray-500 dark:text-gray-400">{message}</Text>
  </View>
);
