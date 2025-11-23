import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEYS = {
	favorites: "@coursehub:favorites",
} as const;

async function getItem<T>(key: string, fallback: T): Promise<T> {
	try {
		const rawValue = await AsyncStorage.getItem(key);
		if (!rawValue) {
			return fallback;
		}
		return JSON.parse(rawValue) as T;
	} catch (error) {
		console.warn(`storageService:getItem failed for key ${key}`, error);
		return fallback;
	}
}

async function setItem<T>(key: string, value: T): Promise<void> {
	try {
		const serialized = JSON.stringify(value);
		await AsyncStorage.setItem(key, serialized);
	} catch (error) {
		console.warn(`storageService:setItem failed for key ${key}`, error);
		throw error;
	}
}

async function removeItem(key: string): Promise<void> {
	try {
		await AsyncStorage.removeItem(key);
	} catch (error) {
		console.warn(`storageService:removeItem failed for key ${key}`, error);
		throw error;
	}
}

export const storageService = {
	keys: STORAGE_KEYS,
	getItem,
	setItem,
	removeItem,
};

export const getFavoriteCourseCodes = async (): Promise<string[]> => {
	return getItem<string[]>(STORAGE_KEYS.favorites, []);
};

export const saveFavoriteCourseCodes = async (codes: string[]): Promise<void> => {
	await setItem(STORAGE_KEYS.favorites, codes);
};

export const clearFavoriteCourseCodes = async (): Promise<void> => {
	await removeItem(STORAGE_KEYS.favorites);
};
