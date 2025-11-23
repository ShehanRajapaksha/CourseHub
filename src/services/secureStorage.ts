import * as SecureStore from "expo-secure-store";

async function getItem(key: string): Promise<string | null> {
  try {
    return await SecureStore.getItemAsync(key);
  } catch (error) {
    console.warn(`secureStorage:getItem failed for key ${key}`, error);
    return null;
  }
}

async function setItem(key: string, value: string): Promise<void> {
  try {
    await SecureStore.setItemAsync(key, value);
  } catch (error) {
    console.warn(`secureStorage:setItem failed for key ${key}`, error);
    throw error;
  }
}

async function deleteItem(key: string): Promise<void> {
  try {
    await SecureStore.deleteItemAsync(key);
  } catch (error) {
    console.warn(`secureStorage:deleteItem failed for key ${key}`, error);
    throw error;
  }
}

async function setObject<T>(key: string, value: T): Promise<void> {
  const serialized = JSON.stringify(value);
  await setItem(key, serialized);
}

async function getObject<T>(key: string): Promise<T | null> {
  const storedValue = await getItem(key);
  if (!storedValue) {
    return null;
  }

  try {
    return JSON.parse(storedValue) as T;
  } catch (error) {
    console.warn(`secureStorage:getObject failed for key ${key}`, error);
    return null;
  }
}

export const secureStorage = {
  getItem,
  setItem,
  deleteItem,
  setObject,
  getObject,
};
