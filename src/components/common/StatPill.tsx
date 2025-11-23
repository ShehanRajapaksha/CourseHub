import { ReactNode } from "react";
import { Text, View } from "react-native";

interface StatPillProps {
  label: string;
  value: ReactNode;
}

export const StatPill = ({ label, value }: StatPillProps) => (
  <View className="rounded-2xl bg-gray-100 px-3 py-2 dark:bg-gray-800">
    <Text className="text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400">{label}</Text>
    <Text className="text-base font-semibold text-gray-900 dark:text-gray-100">{value}</Text>
  </View>
);
