import { FormTextInput } from "@/src/components/common/FormTextInput";
import { LoadingIndicator } from "@/src/components/common/LoadingIndicator";
import { useAuthStore } from "@/src/store/authStore";
import { Feather } from "@expo/vector-icons";
import { yupResolver } from "@hookform/resolvers/yup";
import { Link, useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Pressable, ScrollView, Text, View } from "react-native";
import * as yup from "yup";

const loginSchema = yup
  .object({
    username: yup.string().required("Username is required"),
    password: yup.string().min(6, "Password must be at least 6 characters").required("Password is required"),
  })
  .required();

type LoginFormValues = yup.InferType<typeof loginSchema>;

const LoginScreen = () => {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const login = useAuthStore((state) => state.login);
  const authError = useAuthStore((state) => state.authError);
  const isAuthenticating = useAuthStore((state) => state.isAuthenticating);
  const isHydrated = useAuthStore((state) => state.isHydrated);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const toggleLabel = useMemo(() => (showPassword ? "Hide password" : "Show password"), [showPassword]);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: yupResolver(loginSchema),
    defaultValues: { username: "", password: "" },
    mode: "onChange",
    reValidateMode: "onChange",
  });

  useEffect(() => {
    if (isAuthenticated) {
      router.replace("/(tabs)/courses");
    }
  }, [isAuthenticated, router]);

  const onSubmit = useCallback(
    async (values: LoginFormValues) => {
      try {
        await login({ username: values.username.trim(), password: values.password, expiresInMins: 120 });
      } catch (error) {
        console.warn("Login failed", error);
      }
    },
    [login]
  );

  const renderPasswordToggle = () => (
    <Pressable
      onPress={() => setShowPassword((prev) => !prev)}
      className="ml-3"
      accessibilityRole="button"
      accessibilityLabel={toggleLabel}
    >
      <Feather name={showPassword ? "eye-off" : "eye"} size={20} color="#475569" />
    </Pressable>
  );

  if (!isHydrated) {
    return (
      <View className="flex-1 items-center justify-center bg-gray-50 dark:bg-gray-950">
        <LoadingIndicator label="Preparing sign in" />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-gray-50 dark:bg-gray-950">
      <StatusBar style="light" />
      <ScrollView contentContainerStyle={{ padding: 24, paddingBottom: 40, flexGrow: 1 }} keyboardShouldPersistTaps="handled">
        <View className="mt-8">
          <Text className="text-sm font-semibold uppercase tracking-wide text-indigo-500">CourseHub</Text>
          <Text className="mt-1 text-3xl font-bold text-gray-900 dark:text-gray-100">Welcome back</Text>
          <Text className="mt-2 text-base text-gray-600 dark:text-gray-300">
            Sign in to access your personalized course recommendations.
          </Text>
        </View>

        <View className="mt-8">
          <Controller
            control={control}
            name="username"
            render={({ field: { onChange, onBlur, value } }) => (
              <FormTextInput
                label="Username"
                autoCapitalize="none"
                onChangeText={onChange}
                onBlur={onBlur}
                value={value}
                error={errors.username?.message}
                placeholder="emilys"
              />
            )}
          />

          <Controller
            control={control}
            name="password"
            render={({ field: { onChange, onBlur, value } }) => (
              <FormTextInput
                label="Password"
                secureTextEntry={!showPassword}
                onChangeText={onChange}
                onBlur={onBlur}
                value={value}
                error={errors.password?.message}
                placeholder="Enter your password"
                rightElement={renderPasswordToggle()}
              />
            )}
          />
        </View>

        <Pressable
          onPress={handleSubmit(onSubmit)}
          disabled={isAuthenticating}
          className={`mt-6 rounded-2xl bg-indigo-600 py-4 shadow-lg shadow-indigo-600/30 ${
            isAuthenticating ? "opacity-70" : ""
          }`}
        >
          <Text className="text-center text-lg font-semibold text-white">
            {isAuthenticating ? "Signing in..." : "Sign in"}
          </Text>
        </Pressable>

        {authError ? (
          <Text className="mt-3 text-center text-sm font-semibold text-rose-500">{authError}</Text>
        ) : null}

        <Text className="mt-4 text-center text-sm text-gray-600 dark:text-gray-400">
          New to CourseHub?{" "}
          <Link href="/(auth)/signup" className="font-semibold text-indigo-500">
            Create an account
          </Link>
        </Text>

        <View className="mt-6 rounded-2xl bg-indigo-50 p-4 dark:bg-indigo-900/30">
          <Text className="text-xs font-semibold uppercase tracking-wide text-indigo-600 dark:text-indigo-200">
            Demo credentials
          </Text>
          <Text className="mt-1 text-sm text-gray-700 dark:text-gray-200">Username: emilys</Text>
          <Text className="text-sm text-gray-700 dark:text-gray-200">Password: emilyspass</Text>
        </View>
      </ScrollView>
    </View>
  );
};

export default LoginScreen;
