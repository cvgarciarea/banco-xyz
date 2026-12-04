import BalanceCard from "@/components/BalanceCard";
import { useAuth } from "@/contexts/Auth";
import { Stack } from "expo-router";
import { Button, StyleSheet, Text, View } from "react-native";

export default function Home() {
  const { user, signOut } = useAuth();

  return (
    <View style={{ flex: 1, alignItems: "center" }}>
      <Stack.Screen
        options={{
          headerTitle: () => (
            <View style={styles.header}>
              <View>
                <Text style={styles.headerTitle}>{user?.name}</Text>
                <Text style={styles.headerSubtitle}>{user?.email}</Text>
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

const styles = StyleSheet.create({
  header: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
  },

  headerTitle: {
    fontWeight: "600",
    fontSize: 18,
    letterSpacing: 1.2,
  },

  headerSubtitle: {
    fontSize: 12,
    color: "#666",
  },
});
