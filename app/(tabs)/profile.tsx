import type { ReactElement } from "react";
import { Text, View } from "react-native";

const ProfileScreen = (): ReactElement => {
  return (
    <View className="flex-1 bg-gray-50 dark:bg-gray-950">
      <View className="flex-1 items-center justify-center px-6">
        <Text className="text-2xl font-semibold text-gray-900 dark:text-gray-100">Profile</Text>
        <Text className="mt-2 text-center text-base text-gray-600 dark:text-gray-300">
          Account details and preferences coming soon.
        </Text>
      </View>
    </View>
  );
};

export default ProfileScreen;
