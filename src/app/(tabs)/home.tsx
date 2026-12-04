import { getMyBalance } from "@/api/getMyBalance";
import BalanceCard from "@/components/BalanceCard";
import { useAuth } from "@/contexts/Auth";
import { balanceKeyFactory } from "@/utils/queryKeyFactory";
import Icon from "@react-native-vector-icons/material-design-icons";
import { useQuery } from "@tanstack/react-query";
import { Stack } from "expo-router";
import { Pressable, RefreshControl, ScrollView, StyleSheet, Text, View } from "react-native";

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
          headerTitle: "Mis cuentas",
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

      <Pressable style={styles.logoutButton} onPress={signOut}>
        <Text style={styles.logoutButtonText}>Cerrar sesión</Text>
        <Icon name="logout" size={24} color="red" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "white",
  },

  scrollView: {
    width: "100%",
  },

  scrollViewContent: {
    paddingHorizontal: 16,
    flexGrow: 1,
  },

  header: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
  },

  logoutButton: {
    borderWidth: 1,
    borderColor: "red",
    margin: 16,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    gap: 16,
    paddingVertical: 16,
  },

  logoutButtonText: {
    color: "red",
  },
});
