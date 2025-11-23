import { SectionHeader } from "@/src/components/common/SectionHeader";
import { StatPill } from "@/src/components/common/StatPill";
import { useAuthStore } from "@/src/store/authStore";
import { useCourseStore } from "@/src/store/courseStore";
import { useFavoritesStore } from "@/src/store/favoritesStore";
import { ThemeMode, useThemeStore } from "@/src/store/themeStore";
import { Feather } from "@expo/vector-icons";
import { Link, useFocusEffect } from "expo-router";
import type { ReactElement } from "react";
import { useCallback } from "react";
import { ActivityIndicator, Image, Pressable, ScrollView, StyleSheet, Switch, Text, View } from "react-native";

const ProfileScreen = (): ReactElement => {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const isLoggingOut = useAuthStore((state) => state.isLoggingOut);
  const refreshProfile = useAuthStore((state) => state.refreshProfile);
  const isRefreshingProfile = useAuthStore((state) => state.isRefreshingProfile);
  const profileError = useAuthStore((state) => state.profileError);
  const courses = useCourseStore((state) => state.courses);
  const favoriteCodes = useFavoritesStore((state) => state.favoriteCodes);
  const totalCourses = courses.length;
  const totalFavorites = favoriteCodes.length;
  const displayName = user ? `${user.firstName} ${user.lastName}`.trim() : "CourseHub student";
  const resolvedScheme = useThemeStore((state) => state.resolvedScheme);
  const setThemeMode = useThemeStore((state) => state.setMode);
  const themeMode = useThemeStore((state) => state.mode);

  useFocusEffect(
    useCallback(() => {
      refreshProfile();
    }, [refreshProfile])
  );

  const handleThemeToggle = useCallback(() => {
    const nextMode: ThemeMode = resolvedScheme === "dark" ? "light" : "dark";
    void setThemeMode(nextMode);
  }, [resolvedScheme, setThemeMode]);

  return (
    <View className="flex-1 bg-gray-50 dark:bg-gray-950">
      <ScrollView contentContainerStyle={styles.screenContent}>
        <View className="space-y-10">
          <View className="rounded-3xl bg-white p-6 shadow-sm shadow-black/5 dark:bg-gray-900">
            <View className="flex-row items-center gap-4">
              <Image
                source={{ uri: user?.image ?? "https://dummyjson.com/icon/emilys/128" }}
                className="h-16 w-16 rounded-full"
              />
              <View className="flex-1">
                <Text className="text-sm font-semibold uppercase tracking-wide text-indigo-500">
                  CourseHub member
                </Text>
                <Text className="mt-1 text-2xl font-bold text-gray-900 dark:text-gray-100">{displayName}</Text>
                <Text className="text-sm text-gray-500 dark:text-gray-400">{user?.email ?? "Signed in"}</Text>
              </View>
              <Pressable
                onPress={refreshProfile}
                disabled={isRefreshingProfile}
                className="rounded-full bg-indigo-50 p-3 dark:bg-indigo-900/40"
              >
                {isRefreshingProfile ? (
                  <ActivityIndicator size="small" color="#4338ca" />
                ) : (
                  <Feather name="refresh-ccw" size={18} color="#4338ca" />
                )}
              </Pressable>
            </View>
            <View className="mt-4 flex-row flex-wrap gap-3">
              <View className="rounded-2xl bg-indigo-50 px-3 py-2 dark:bg-indigo-900/30">
                <Text className="text-xs uppercase tracking-wide text-indigo-600 dark:text-indigo-200">Username</Text>
                <Text className="text-base font-semibold text-gray-900 dark:text-gray-100">@{user?.username}</Text>
              </View>
              <View className="rounded-2xl bg-indigo-50 px-3 py-2 dark:bg-indigo-900/30">
                <Text className="text-xs uppercase tracking-wide text-indigo-600 dark:text-indigo-200">Mode</Text>
                <Text className="text-base font-semibold text-gray-900 dark:text-gray-100">
                  {themeMode === "system" ? `System (${resolvedScheme})` : themeMode}
                </Text>
              </View>
            </View>
            {profileError ? (
              <Text className="mt-3 text-sm font-semibold text-rose-500">{profileError}</Text>
            ) : null}
          </View>

          <View className="my-4">
            <SectionHeader title="Your stats" subtitle="Snapshot of your learning" />
            <View className="flex-row gap-4">
              <StatPill label="Total courses" value={totalCourses} />
              <StatPill label="Favorites" value={totalFavorites} />
            </View>
          </View>

          <View className="my-4">
            <SectionHeader title="Quick actions" subtitle="Jump into common tasks" />
            <View className="space-y-4">
              <Link
                href="/(tabs)/favorites"
                className="flex-row items-center justify-between rounded-3xl bg-white p-5 shadow-sm shadow-black/5 dark:bg-gray-900"
              >
                <View className="my-4 r-20">
                  <Text className="text-base font-semibold text-gray-900 dark:text-gray-100">View favorites</Text>
                  <Text className="text-sm text-gray-500 dark:text-gray-400">
                    {totalFavorites
                      ? `${totalFavorites} course${totalFavorites === 1 ? "" : "s"}`
                      : "No saved courses yet"}
                  </Text>
                </View>
                
              </Link>
              <View className="flex-row items-center justify-between rounded-3xl bg-white p-5 shadow-sm shadow-black/5 dark:bg-gray-900 my-4">
                <View>
                  <Text className="text-base font-semibold text-gray-900 dark:text-gray-100">Dark mode</Text>
                  <Text className="text-sm text-gray-500 dark:text-gray-400">Toggle the CourseHub appearance</Text>
                </View>
                <Switch
                  value={resolvedScheme === "dark"}
                  onValueChange={handleThemeToggle}
                  trackColor={{ false: "#c7d2fe", true: "#4338ca" }}
                  thumbColor={resolvedScheme === "dark" ? "#f8fafc" : "#ffffff"}
                />
              </View>
              <Pressable
                onPress={logout}
                disabled={isLoggingOut}
                className={`flex-row items-center justify-center rounded-3xl bg-rose-600 p-5 shadow-sm shadow-rose-600/30 ${isLoggingOut ? "opacity-70" : ""
                  }`}
              >
                <Feather name="log-out" size={18} color="#ffffff" />
                <Text className="ml-2 text-base font-semibold text-white">
                  {isLoggingOut ? "Signing out..." : "Sign out"}
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  screenContent: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 40,
  },
});
