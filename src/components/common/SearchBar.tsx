import { Feather } from "@expo/vector-icons";
import { TextInput, View } from "react-native";
import { TouchableOpacity } from "react-native-gesture-handler";

interface SearchBarProps {
  value: string;
  placeholder?: string;
  onChangeText: (value: string) => void;
  onClear?: () => void;
}

export const SearchBar = ({ value, placeholder, onChangeText, onClear }: SearchBarProps) => {
  const hasValue = value.trim().length > 0;

  return (
    <View className="flex-row items-center rounded-2xl bg-white/90 px-3 py-2 shadow-sm dark:bg-gray-900">
      <Feather name="search" size={18} color="#6b7280" />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder ?? "Search courses"}
        placeholderTextColor="#9ca3af"
        className="ml-2 flex-1 text-base text-gray-900 dark:text-gray-100"
        returnKeyType="search"
      />
      {hasValue && (
        <TouchableOpacity onPress={onClear} accessibilityRole="button" accessibilityLabel="Clear search">
          <Feather name="x-circle" size={18} color="#9ca3af" />
        </TouchableOpacity>
      )}
    </View>
  );
};
