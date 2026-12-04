import { getMyTransfers } from "@/api/getMyTransfers";
import TransferItem from "@/components/TransferItem";
import { useAuth } from "@/contexts/Auth";
import { transfersKeyFactory } from "@/utils/queryKeyFactory";
import { useQuery } from "@tanstack/react-query";
import { Stack } from "expo-router";
import { useCallback } from "react";
import { FlatList, RefreshControl, StyleSheet, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

export default function MyTransfers() {
  const { user, token } = useAuth();

  const {
    data: transfers,
    isRefetching,
    isLoading,
    refetch,
  } = useQuery({
    enabled: !!token,
    queryKey: transfersKeyFactory.byUser(user?.id),
    queryFn: () => getMyTransfers({ token: token! }),
  });

  const onRefresh = useCallback(() => {
    refetch();
  }, [refetch]);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.contentWrapper}>
          <Stack.Screen options={{ headerTitle: "Transfers" }} />

          <FlatList
            refreshControl={<RefreshControl refreshing={isLoading || isRefetching} onRefresh={onRefresh} />}
            data={Array.isArray(transfers) ? transfers : []}
            keyExtractor={transfer => transfer.id}
            renderItem={({ item }) => <TransferItem transfer={item} />}
          />
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },

  contentWrapper: {
    flex: 1,
    padding: 16,
  },
});
