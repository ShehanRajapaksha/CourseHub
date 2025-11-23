import { PropsWithChildren } from "react";
import { Text, View } from "react-native";

interface SectionHeaderProps extends PropsWithChildren {
  title: string;
  subtitle?: string;
}

export const SectionHeader = ({ title, subtitle, children }: SectionHeaderProps) => (
  <View className="mb-3 flex-row items-center justify-between">
    <View>
      <Text className="text-lg font-semibold text-gray-900 dark:text-gray-100">{title}</Text>
      {subtitle ? (
        <Text className="text-sm text-gray-500 dark:text-gray-400">{subtitle}</Text>
      ) : null}
    </View>
    {children}
  </View>
);
