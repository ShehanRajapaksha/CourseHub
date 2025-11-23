import { Stack } from "expo-router";
import type { ReactElement } from "react";
import { SafeAreaView } from "react-native-safe-area-context";

const AuthLayout = (): ReactElement => {
  return (
    <SafeAreaView style={{ flex: 1 }} edges={["top", "left", "right"]}>
    <Stack
      screenOptions={{
        headerShown: false,
        animation: "slide_from_right",
      }}
    />
    </SafeAreaView>
  );
};

export default AuthLayout;
