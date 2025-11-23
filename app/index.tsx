import { LoadingIndicator } from "@/src/components/common/LoadingIndicator";
import { useAuthStore } from "@/src/store/authStore";
import { Redirect } from "expo-router";
import { View } from "react-native";

export default function Index() {
  const isHydrated = useAuthStore((state) => state.isHydrated);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  if (!isHydrated) {
    return (
      <View className="flex-1 items-center justify-center bg-gray-50 dark:bg-gray-950">
        <LoadingIndicator label="Preparing CourseHub" />
      </View>
    );
  }

  return <Redirect href={isAuthenticated ? "/(tabs)/courses" : "/(auth)/login"} />;
}
