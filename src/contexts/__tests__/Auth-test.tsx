import { queryClient } from "@/utils/queryClient";
import { act, renderHook, waitFor } from "@testing-library/react-native";
import * as SecureStore from "expo-secure-store";
import React from "react";
import { SessionProvider, useAuth } from "../Auth";

beforeAll(() => {
  globalThis.IS_REACT_ACT_ENVIRONMENT = true;
});

// Mock the external dependencies
jest.mock("expo-secure-store", () => ({
  getItemAsync: jest.fn(),
  setItemAsync: jest.fn(),
  deleteItemAsync: jest.fn(),
}));

jest.mock("@/utils/queryClient", () => ({
  queryClient: {
    cancelQueries: jest.fn(),
    clear: jest.fn(),
  },
}));

const mockedSecureStore = SecureStore as jest.Mocked<typeof SecureStore>;
const mockedQueryClient = queryClient as jest.Mocked<typeof queryClient>;

const wrapper = ({ children }: { children: React.ReactNode }) => <SessionProvider>{children}</SessionProvider>;

const fakeUser = { id: 1, name: "Test User", email: "fake@mail.com" };

beforeEach(() => {
  jest.clearAllMocks();
  mockedSecureStore.getItemAsync.mockResolvedValue(null);
});

describe("AuthContext", () => {
  describe("initial load", () => {
    it("starts with null token/user and finishes loading when no stored data", async () => {
      const { result } = await renderHook(() => useAuth(), { wrapper });

      expect(result.current.isLoading).toBe(false);

      expect(result.current.token).toBeNull();
      expect(result.current.user).toBeNull();
    });

    it("restores token and user from SecureStore", async () => {
      mockedSecureStore.getItemAsync.mockImplementation(key =>
        Promise.resolve(key === "token" ? "stored-token" : JSON.stringify(fakeUser)),
      );

      const { result } = await renderHook(() => useAuth(), { wrapper });

      await waitFor(() => expect(result.current.isLoading).toBe(false));

      expect(result.current.token).toBe("stored-token");
      expect(result.current.user).toEqual(fakeUser);
    });

    describe("signIn", () => {
      it("sets token and user, and persists them", async () => {
        const { result } = await renderHook(() => useAuth(), { wrapper });
        await waitFor(() => expect(result.current.isLoading).toBe(false));

        await act(() => {
          result.current.signIn("new-token", fakeUser);
        });

        expect(result.current.token).toBe("new-token");
        expect(result.current.user).toEqual(fakeUser);
        expect(mockedSecureStore.setItemAsync).toHaveBeenCalledWith("token", "new-token");
        expect(mockedSecureStore.setItemAsync).toHaveBeenCalledWith("user", JSON.stringify(fakeUser));
      });
    });

    describe("signOut", () => {
      it("clears state, storage and the query cache", async () => {
        // Start logged in
        mockedSecureStore.getItemAsync.mockImplementation(key =>
          Promise.resolve(key === "token" ? "stored-token" : JSON.stringify(fakeUser)),
        );

        const { result } = await renderHook(() => useAuth(), { wrapper });
        await waitFor(() => expect(result.current.isLoading).toBe(false));
        expect(result.current.token).toBe("stored-token");

        await act(async () => {
          await result.current.signOut();
        });

        expect(mockedQueryClient.cancelQueries).toHaveBeenCalled();
        expect(mockedQueryClient.clear).toHaveBeenCalled();
        expect(mockedSecureStore.deleteItemAsync).toHaveBeenCalledWith("token");
        expect(mockedSecureStore.deleteItemAsync).toHaveBeenCalledWith("user");
        expect(result.current.token).toBeNull();
        expect(result.current.user).toBeNull();
      });
    });
  });
});
