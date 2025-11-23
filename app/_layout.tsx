import { LoadingIndicator } from "@/src/components/common/LoadingIndicator";
import { useThemeStore } from "@/src/store/themeStore";
import { DarkTheme, DefaultTheme, ThemeProvider } from "@react-navigation/native";
import { Stack } from "expo-router";
import { useEffect } from "react";
import { View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";
import "../global.css";

export default function RootLayout() {
  const resolvedScheme = useThemeStore((state) => state.resolvedScheme);
  const hydrateTheme = useThemeStore((state) => state.hydrate);
  const themeHydrated = useThemeStore((state) => state.isHydrated);
  const backgroundColor = resolvedScheme === "dark" ? "#020617" : "#f8fafc";

  useEffect(() => {
    hydrateTheme();
  }, [hydrateTheme]);

  if (!themeHydrated) {
    return (
      <GestureHandlerRootView style={{ flex: 1 }}>
        <SafeAreaProvider>
         
            <View className="flex-1 items-center justify-center" style={{ backgroundColor }}>
              <LoadingIndicator label="Applying theme" />
            </View>

        </SafeAreaProvider>
      </GestureHandlerRootView>
    );
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        
          <ThemeProvider value={resolvedScheme === "dark" ? DarkTheme : DefaultTheme}>
            <Stack
              screenOptions={{
                headerShadowVisible: false,
                headerStyle: {
                  backgroundColor: resolvedScheme === "dark" ? "#0f172a" : "#f8fafc",
                },
                headerTitleStyle: {
                  fontWeight: "600",
                },
                contentStyle: {
                  paddingTop: 0,
                  marginTop: 0,
                },
              }}
            >
              <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
              <Stack.Screen name="(auth)" options={{ headerShown: false, presentation: "modal" }} />
              <Stack.Screen name="course/[courseCode]" options={{ title: "Course detail" }} />
            </Stack>
          </ThemeProvider>
       
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
