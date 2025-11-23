import { ActivityIndicator, Text, View } from "react-native";

interface LoadingIndicatorProps {
  label?: string;
}

export const LoadingIndicator = ({ label = "Loading" }: LoadingIndicatorProps) => (
  <View className="items-center justify-center py-12">
    <ActivityIndicator size="large" color="#6366f1" />
    <Text className="mt-3 text-base text-gray-600 dark:text-gray-300">{label}</Text>
  </View>
);
