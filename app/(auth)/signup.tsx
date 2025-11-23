import { FormTextInput } from "@/src/components/common/FormTextInput";
import { LoadingIndicator } from "@/src/components/common/LoadingIndicator";
import { useAuthStore } from "@/src/store/authStore";
import { Feather } from "@expo/vector-icons";
import { yupResolver } from "@hookform/resolvers/yup";
import { Link, useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useCallback, useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Alert, Pressable, ScrollView, Text, View } from "react-native";
import * as yup from "yup";

const signupSchema = yup
  .object({
    firstName: yup.string().required("First name is required").min(2, "Too short"),
    lastName: yup.string().required("Last name is required").min(2, "Too short"),
    email: yup.string().email("Enter a valid email").required("Email is required"),
    password: yup
      .string()
      .required("Password is required")
      .min(8, "At least 8 characters")
      .matches(/[A-Z]/, "Add an uppercase letter")
      .matches(/[0-9]/, "Add a number"),
    confirmPassword: yup
      .string()
      .oneOf([yup.ref("password")], "Passwords must match")
      .required("Confirm your password"),
  })
  .required();

type SignupFormValues = yup.InferType<typeof signupSchema>;

const SignupScreen = () => {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const isHydrated = useAuthStore((state) => state.isHydrated);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignupFormValues>({
    resolver: yupResolver(signupSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
    mode: "onChange",
    reValidateMode: "onChange",
  });

  const onSubmit = useCallback((values: SignupFormValues) => {
    Alert.alert("Account preview", `${values.firstName}, your CourseHub profile is almost ready!`);
    console.log("Signup data", values);
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      router.replace("/(tabs)/courses");
    }
  }, [isAuthenticated, router]);

  if (!isHydrated) {
    return (
      <View className="flex-1 items-center justify-center bg-gray-50 dark:bg-gray-950">
        <LoadingIndicator label="Preparing signup" />
      </View>
    );
  }

  const renderToggle = (isVisible: boolean, onPress: () => void, label: string) => (
    <Pressable onPress={onPress} className="ml-3" accessibilityRole="button" accessibilityLabel={label}>
      <Feather name={isVisible ? "eye-off" : "eye"} size={20} color="#475569" />
    </Pressable>
  );

  return (
    <View className="flex-1 bg-gray-50 dark:bg-gray-950">
      <StatusBar style="light" />
      <ScrollView contentContainerStyle={{ padding: 24, paddingBottom: 40, flexGrow: 1 }} keyboardShouldPersistTaps="handled">
        <View className="mt-8">
          <Text className="text-sm font-semibold uppercase tracking-wide text-indigo-500">Join CourseHub</Text>
          <Text className="mt-1 text-3xl font-bold text-gray-900 dark:text-gray-100">
            Create your free account
          </Text>
          <Text className="mt-2 text-base text-gray-600 dark:text-gray-300">
            Save favorites, sync progress, and get tailored course ideas.
          </Text>
        </View>

        <View className="mt-8">
          <Controller
            control={control}
            name="firstName"
            render={({ field: { onChange, onBlur, value } }) => (
              <FormTextInput
                label="First name"
                autoCapitalize="words"
                onChangeText={onChange}
                onBlur={onBlur}
                value={value}
                error={errors.firstName?.message}
                placeholder="Ada"
              />
            )}
          />

          <Controller
            control={control}
            name="lastName"
            render={({ field: { onChange, onBlur, value } }) => (
              <FormTextInput
                label="Last name"
                autoCapitalize="words"
                onChangeText={onChange}
                onBlur={onBlur}
                value={value}
                error={errors.lastName?.message}
                placeholder="Lovelace"
              />
            )}
          />

          <Controller
            control={control}
            name="email"
            render={({ field: { onChange, onBlur, value } }) => (
              <FormTextInput
                label="Email"
                keyboardType="email-address"
                autoCapitalize="none"
                autoComplete="email"
                inputMode="email"
                onChangeText={onChange}
                onBlur={onBlur}
                value={value}
                error={errors.email?.message}
                placeholder="you@university.edu"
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
                placeholder="Create a password"
                rightElement={renderToggle(showPassword, () => setShowPassword((prev) => !prev), showPassword ? "Hide password" : "Show password")}
              />
            )}
          />

          <Controller
            control={control}
            name="confirmPassword"
            render={({ field: { onChange, onBlur, value } }) => (
              <FormTextInput
                label="Confirm password"
                secureTextEntry={!showConfirmPassword}
                onChangeText={onChange}
                onBlur={onBlur}
                value={value}
                error={errors.confirmPassword?.message}
                placeholder="Repeat your password"
                rightElement={renderToggle(
                  showConfirmPassword,
                  () => setShowConfirmPassword((prev) => !prev),
                  showConfirmPassword ? "Hide confirmation" : "Show confirmation"
                )}
              />
            )}
          />
        </View>

        <Pressable
          onPress={handleSubmit(onSubmit)}
          disabled={isSubmitting}
          className={`mt-6 rounded-2xl bg-indigo-600 py-4 shadow-lg shadow-indigo-600/30 ${isSubmitting ? "opacity-70" : ""}`}
        >
          <Text className="text-center text-lg font-semibold text-white">Create account</Text>
        </Pressable>

        <Text className="mt-4 text-center text-sm text-gray-600 dark:text-gray-400">
          Already have an account?{" "}
          <Link href="/(auth)/login" className="font-semibold text-indigo-500">
            Sign in
          </Link>
        </Text>
      </ScrollView>
    </View>
  );
};

export default SignupScreen;
