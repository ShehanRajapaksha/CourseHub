import { LoadingIndicator } from "@/src/components/common/LoadingIndicator";
import { useAuthStore } from "@/src/store/authStore";
import { useThemeStore } from "@/src/store/themeStore";
import { Feather } from "@expo/vector-icons";
import { Redirect, Tabs } from "expo-router";
import type { ReactElement } from "react";
import { View } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

const TAB_HEIGHT = 60;

const TabsLayout = (): ReactElement => {
  const resolvedScheme = useThemeStore((state) => state.resolvedScheme);
  const insets = useSafeAreaInsets();
  const isDark = resolvedScheme === "dark";
  const bottomInset = insets.bottom || 16;
  const isHydrated = useAuthStore((state) => state.isHydrated);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const backgroundColor = isDark ? "#020617" : "#f8fafc";

  if (!isHydrated) {
    return (
      <View className="flex-1 items-center justify-center bg-gray-50 dark:bg-gray-950">
        <LoadingIndicator label="Loading session" />
      </View>
    );
  }

  if (!isAuthenticated) {
    return <Redirect href="/(auth)/login" />;
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor }} edges={["top", "left", "right"]}>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: isDark ? "#c7d2fe" : "#4338ca",
          tabBarInactiveTintColor: isDark ? "#475569" : "#94a3b8",
          tabBarStyle: {
            backgroundColor: isDark ? "#0f172a" : "#ffffff",
            borderTopWidth: 0,
            height: TAB_HEIGHT + bottomInset,
            paddingTop: 8,
            paddingBottom: bottomInset,
            shadowColor: "#000",
            shadowOpacity: 0.08,
            shadowOffset: { width: 0, height: -2 },
            shadowRadius: 8,
            elevation: 10,
          },
          tabBarLabelStyle: {
            fontSize: 12,
            fontWeight: "600",
          },
        }}
        initialRouteName="courses"
      >
        <Tabs.Screen
          name="courses"
          options={{
            title: "Courses",
            tabBarIcon: ({ color, size }) => <Feather name="book-open" color={color} size={size} />,
          }}
        />
        <Tabs.Screen
          name="favorites"
          options={{
            title: "Favorites",
            tabBarIcon: ({ color, size }) => <Feather name="star" color={color} size={size} />,
          }}
        />
        <Tabs.Screen
          name="profile"
          options={{
            title: "Profile",
            tabBarIcon: ({ color, size }) => <Feather name="user" color={color} size={size} />,
          }}
        />
      </Tabs>
    </SafeAreaView>
  );
};

export default TabsLayout;