import { getMyTransfers } from "@/api/getMyTransfers";
import FAB from "@/components/FAB";
import SafeAreaView from "@/components/SafeAreaView";
import TransferItem from "@/components/TransferItem";
import { useAuth } from "@/contexts/Auth";
import { transfersKeyFactory } from "@/utils/queryKeyFactory";
import { useQuery } from "@tanstack/react-query";
import { router, Stack } from "expo-router";
import { useCallback } from "react";
import { FlatList, RefreshControl, StyleSheet, View } from "react-native";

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
    <SafeAreaView>
      <View style={styles.contentWrapper}>
        <Stack.Screen options={{ headerTitle: "Transferencias" }} />

        <FlatList
          refreshControl={<RefreshControl refreshing={isLoading || isRefetching} onRefresh={onRefresh} />}
          data={Array.isArray(transfers) ? transfers : []}
          keyExtractor={transfer => transfer.id}
          renderItem={({ item }) => <TransferItem transfer={item} />}
        />
      </View>

      <FAB onPress={() => router.push("/transfer")} />
    </SafeAreaView>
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
