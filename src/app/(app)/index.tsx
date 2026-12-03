import { useAuth } from "@/contexts/Auth";
import { Button, Text, View } from "react-native";

export default function Home() {
  const { signOut } = useAuth();

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>Welcome! You are logged in.</Text>
      <Button title="Sign Out" onPress={signOut} />
    </View>
  );
}
