import { useAuth } from "@/contexts/Auth";
import { Redirect, Stack } from "expo-router";

export default function AppLayout() {
  const { token, isLoading } = useAuth();

  console.log({ token, isLoading });

  if (isLoading) return null; // TODO: create a Loading component

  if (!token) {
    return <Redirect href="/sign-in" />;
  }

  return <Stack />;
}
