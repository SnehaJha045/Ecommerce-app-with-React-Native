import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import axios from 'axios';
import {
  clearAccessToken,
  getAccessToken,
} from '../services/api';
import {
  getCurrentUser,
  loginUser,
  logoutUser,
  registerUser,
  type User,
} from '../services/authService';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (
    name: string,
    email: string,
    phone: string,
    password: string
  ) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    async function restoreSession() {
      try {
        const token = await getAccessToken();

        if (!token) {
          if (mounted) setIsAuthenticated(false);
          return;
        }

        // The API request automatically sends the saved JWT as a Bearer token.
        const currentUser = await getCurrentUser();

        if (mounted) {
          setUser(currentUser);
          setIsAuthenticated(true);
        }
      } catch (error) {
        const status = axios.isAxiosError(error)
          ? error.response?.status
          : undefined;

        if (status === 401 || status === 403) {
          // The server rejected the token, so remove the expired/invalid token.
          await clearAccessToken();
          if (mounted) {
            setUser(null);
            setIsAuthenticated(false);
          }
        } else if (mounted) {
          // Keep the token on network/server errors; profile loading can be retried.
          setIsAuthenticated(Boolean(await getAccessToken()));
        }
      } finally {
        if (mounted) setLoading(false);
      }
    }

    void restoreSession();

    return () => {
      mounted = false;
    };
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    const response = await loginUser(email, password);
    setUser(response.user);
    setIsAuthenticated(true);
  }, []);

  const register = useCallback(
    async (name: string, email: string, phone: string, password: string) => {
      const response = await registerUser(name, email, phone, password);

      // Registration may not sign the user in. Only mark authenticated
      // when the API actually returns a user.
      if (response.user) {
        setUser(response.user);
        setIsAuthenticated(true);
      }
    },
    []
  );

  const logout = useCallback(async () => {
    try {
      await logoutUser();
    } finally {
      setUser(null);
      setIsAuthenticated(false);
    }
  }, []);

  const value = useMemo(
    () => ({ user, isAuthenticated, loading, login, register, logout }),
    [user, isAuthenticated, loading, login, register, logout]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider');
  }

  return context;
}