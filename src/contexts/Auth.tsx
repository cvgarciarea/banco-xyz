import { type User } from "@/typedefs/auth";
import { queryClient } from "@/utils/queryClient";
import * as SecureStore from "expo-secure-store";
import { type PropsWithChildren, createContext, useCallback, useContext, useEffect, useState } from "react";

const TOKEN_KEY = "token";
const USER_KEY = "user";

type AuthContextType = {
  token: string | null;
  user: User | null;
  isLoading: boolean;
  signIn: (token: string, user: User) => void;
  signOut: () => void;
};

const defaultAuthContextValues = {
  token: null,
  user: null,
  isLoading: false,
  signIn: () => null,
  signOut: () => null,
};

const AuthContext = createContext<AuthContextType>(defaultAuthContextValues);

export const useAuth = () => {
  const value = useContext(AuthContext);
  if (!value) throw new Error("useSession must be wrapped in a <AuthContextProvider />");

  return value;
};

export const SessionProvider = ({ children }: PropsWithChildren) => {
  const [isLoading, setIsLoading] = useState(false);
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);

  const signIn = useCallback((newToken: string, newUser: User) => {
    setToken(newToken);
    setUser(newUser);

    SecureStore.setItemAsync(TOKEN_KEY, newToken);
    SecureStore.setItemAsync(USER_KEY, JSON.stringify(newUser));
  }, []);

  const signOut = useCallback(async () => {
    await queryClient.cancelQueries();
    queryClient.clear();

    setToken(null);
    setUser(null);

    SecureStore.deleteItemAsync(TOKEN_KEY);
    SecureStore.deleteItemAsync(USER_KEY);
  }, []);

  useEffect(() => {
    const asyncReadStoredToken = async () => {
      const [storedToken, storedUser] = await Promise.all(
        [TOKEN_KEY, USER_KEY].map(key => SecureStore.getItemAsync(key)),
      );

      let tokenValue: string | null = storedToken;
      let userValue: User | null = null;

      if (storedToken && storedUser) {
        try {
          userValue = JSON.parse(storedUser);
        } catch {
          tokenValue = null;
          userValue = null;
        }
      }

      setToken(tokenValue);
      setUser(userValue);
      setIsLoading(false);
    };

    setIsLoading(true);
    asyncReadStoredToken();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        isLoading,
        signIn,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
