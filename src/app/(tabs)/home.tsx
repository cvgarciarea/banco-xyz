import { getMyBalance } from "@/api/getMyBalance";
import BalanceCard from "@/components/BalanceCard";
import { useAuth } from "@/contexts/Auth";
import { balanceKeyFactory } from "@/utils/queryKeyFactory";
import { useQuery } from "@tanstack/react-query";
import { Stack } from "expo-router";
import { Button, RefreshControl, ScrollView, StyleSheet, Text, View } from "react-native";

export default function Home() {
  const { user, token, signOut } = useAuth();

  const {
    data: balance,
    isLoading,
    isError,
    refetch,
    isRefetching,
  } = useQuery({
    enabled: !!token,
    queryKey: balanceKeyFactory.byUser(user?.id),
    queryFn: () => getMyBalance({ token: token! }),
  });

  return (
    <View style={styles.screen}>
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

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollViewContent}
        refreshControl={
          <RefreshControl
            refreshing={isRefetching}
            onRefresh={() => {
              refetch();
            }}
          />
        }
      >
        <BalanceCard isLoading={isLoading} isError={isError} balance={balance} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },

  scrollView: {
    width: "100%",
  },

  scrollViewContent: {
    paddingHorizontal: 16,
  },

  header: {
    width: "100%",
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
