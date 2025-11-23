import type { ReactNode } from "react";
import { forwardRef } from "react";
import type { TextInputProps } from "react-native";
import { Text, TextInput, View } from "react-native";

interface FormTextInputProps extends TextInputProps {
  label: string;
  error?: string;
  rightElement?: ReactNode;
}

export const FormTextInput = forwardRef<TextInput, FormTextInputProps>(
  ({ label, error, rightElement, ...textInputProps }, ref) => {
    const borderColor = error ? "border-rose-500" : "border-gray-200 dark:border-gray-700";

    return (
      <View className="mb-4">
        <Text className="text-sm font-semibold text-gray-700 dark:text-gray-200">{label}</Text>
        <View className={`mt-2 flex-row items-center rounded-2xl border ${borderColor} bg-white/90 px-3 dark:bg-gray-900`}>
          <TextInput
            ref={ref}
            placeholderTextColor="#94a3b8"
            className="flex-1 py-3 text-base text-gray-900 dark:text-gray-100"
            {...textInputProps}
          />
          {rightElement}
        </View>
        {error ? <Text className="mt-1 text-xs font-medium text-rose-500">{error}</Text> : null}
      </View>
    );
  }
);

FormTextInput.displayName = "FormTextInput";
