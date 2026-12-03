import BalanceCard from "@/components/BalanceCard";
import { useAuth } from "@/contexts/Auth";
import { Stack } from "expo-router";
import { Button, Text, View } from "react-native";

export default function Home() {
  const { user, signOut } = useAuth();

  return (
    <View style={{ flex: 1, alignItems: "center" }}>
      <Stack.Screen
        options={{
          headerTitle: () => (
            <View style={{ flex: 1, flexDirection: "row", justifyContent: "space-between" }}>
              <View>
                <Text style={{ fontWeight: "600", fontSize: 18, letterSpacing: 1.2 }}>{user?.name}</Text>
                <Text style={{ fontSize: 12, color: "#666" }}>{user?.email}</Text>
              </View>

              <Button title="Log out" onPress={signOut} />
            </View>
          ),
        }}
      />

      <BalanceCard />
    </View>
  );
}
