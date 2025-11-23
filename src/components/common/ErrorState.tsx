import { Text, View } from "react-native";

interface ErrorStateProps {
  title?: string;
  message: string;
}

export const ErrorState = ({ title = "Something went wrong", message }: ErrorStateProps) => (
  <View className="items-center rounded-3xl border border-red-200 bg-red-50 p-6 dark:border-red-900 dark:bg-red-950/60">
    <Text className="text-lg font-semibold text-red-600 dark:text-red-300">{title}</Text>
    <Text className="mt-2 text-center text-base text-red-500 dark:text-red-200">{message}</Text>
  </View>
);
