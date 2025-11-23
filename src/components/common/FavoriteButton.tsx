import { Ionicons } from "@expo/vector-icons";
import { memo } from "react";
import type { GestureResponderEvent } from "react-native";
import { Pressable } from "react-native";

type FavoriteButtonTone = "onLight" | "onDark";

interface FavoriteButtonProps {
	isActive: boolean;
	onToggle?: () => void;
	size?: number;
	tone?: FavoriteButtonTone;
}

export const FavoriteButton = memo(
	({ isActive, onToggle, size = 22, tone = "onLight" }: FavoriteButtonProps) => {
		const handlePress = (event: GestureResponderEvent) => {
			event.stopPropagation();
			onToggle?.();
		};

		const containerClass = tone === "onDark"
			? "bg-slate-900/70 border border-white/15"
			: "bg-white border border-slate-200 shadow-sm dark:bg-slate-800/60 dark:border-slate-700";

		const iconColor = isActive
			? "#f43f5e"
			: tone === "onDark"
				? "#f1f5f9"
				: "#64748b";

		return (
			<Pressable
				onPress={handlePress}
				hitSlop={12}
				className={`items-center justify-center rounded-full p-2 ${containerClass}`}
			>
				<Ionicons name={isActive ? "heart" : "heart-outline"} size={size} color={iconColor} />
			</Pressable>
		);
	}
);

FavoriteButton.displayName = "FavoriteButton";
