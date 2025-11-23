import { fetchCurrentUser, loginRequest, logoutRequest } from "@/src/services/authService";
import { secureStorage } from "@/src/services/secureStorage";
import type { AuthUser, LoginPayload } from "@/src/types/auth";
import { create } from "zustand";

const AUTH_SESSION_KEY = "coursehub_auth_session";

interface AuthSession {
  token: string;
  refreshToken?: string | null;
  user: AuthUser;
}

interface AuthState {
  user: AuthUser | null;
  token: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  isHydrated: boolean;
  isAuthenticating: boolean;
  isLoggingOut: boolean;
  authError: string | null;
  isRefreshingProfile: boolean;
  profileError: string | null;
  hydrate: () => Promise<void>;
  login: (payload: LoginPayload) => Promise<void>;
  logout: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

const initialState: Omit<AuthState, "hydrate" | "login" | "logout" | "refreshProfile"> = {
  user: null,
  token: null,
  refreshToken: null,
  isAuthenticated: false,
  isHydrated: false,
  isAuthenticating: false,
  isLoggingOut: false,
  authError: null,
  isRefreshingProfile: false,
  profileError: null,
};

export const useAuthStore = create<AuthState>((set, get) => ({
  ...initialState,
  hydrate: async () => {
    if (get().isHydrated) {
      return;
    }

    const storedSession = await secureStorage.getObject<AuthSession>(AUTH_SESSION_KEY);
    if (storedSession?.token) {
      set({
        user: storedSession.user,
        token: storedSession.token,
        refreshToken: storedSession.refreshToken ?? null,
        isAuthenticated: true,
        isHydrated: true,
        profileError: null,
      });
      return;
    }

    set({ isHydrated: true });
  },
  login: async (payload) => {
    set({ isAuthenticating: true, authError: null });
    try {
      const response = await loginRequest(payload);
      const session: AuthSession = {
        token: response.token,
        refreshToken: response.refreshToken ?? null,
        user: {
          id: response.id,
          username: response.username,
          email: response.email,
          firstName: response.firstName,
          lastName: response.lastName,
          image: response.image,
        },
      };

      await secureStorage.setObject(AUTH_SESSION_KEY, session);

      set({
        user: session.user,
        token: session.token,
        refreshToken: session.refreshToken ?? null,
        isAuthenticated: true,
        isAuthenticating: false,
        authError: null,
        profileError: null,
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unable to sign in";
      set({ authError: message, isAuthenticating: false });
      throw error;
    }
  },
  logout: async () => {
    if (get().isLoggingOut) {
      return;
    }

    set({ isLoggingOut: true });
    try {
      const token = get().token;
      if (token) {
        await logoutRequest(token);
      }
    } finally {
      await secureStorage.deleteItem(AUTH_SESSION_KEY);
      set({
        ...initialState,
        isHydrated: true,
        isLoggingOut: false,
        authError: null,
      });
    }
  },
  refreshProfile: async () => {
    const { token, refreshToken, isRefreshingProfile } = get();
    if (!token || isRefreshingProfile) {
      return;
    }

    set({ isRefreshingProfile: true, profileError: null });
    try {
      const response = await fetchCurrentUser(token);
      const user: AuthUser = {
        id: response.id,
        username: response.username,
        email: response.email,
        firstName: response.firstName,
        lastName: response.lastName,
        image: response.image,
      };

      await secureStorage.setObject(AUTH_SESSION_KEY, {
        token,
        refreshToken,
        user,
      });

      set({ user, isRefreshingProfile: false });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unable to load profile";
      set({ isRefreshingProfile: false, profileError: message });
    }
  },
}));

void useAuthStore.getState().hydrate();
