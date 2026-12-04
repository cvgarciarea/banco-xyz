import { getMyTransfers } from "@/api/getMyTransfers";
import FAB from "@/components/FAB";
import SafeAreaView from "@/components/SafeAreaView";
import TransferItem from "@/components/TransferItem";
import { useAuth } from "@/contexts/Auth";
import { transfersKeyFactory } from "@/utils/queryKeyFactory";
import Icon from "@react-native-vector-icons/material-design-icons";
import { useQuery } from "@tanstack/react-query";
import { router, Stack } from "expo-router";
import { useCallback, useState } from "react";
import { FlatList, Pressable, RefreshControl, StyleSheet, TextInput, View } from "react-native";

export default function MyTransfers() {
  const { user, token } = useAuth();

  const [search, setSearch] = useState("");

  const {
    data: transfers,
    isRefetching,
    isLoading,
    refetch,
  } = useQuery({
    enabled: !!token,
    queryKey: transfersKeyFactory.withFilters({ userId: user?.id!, search }),
    queryFn: () => getMyTransfers({ token: token!, search }),
  });

  const onRefresh = useCallback(() => {
    refetch();
  }, [refetch]);

  return (
    <SafeAreaView>
      <View style={styles.contentWrapper}>
        <Stack.Screen options={{ headerTitle: "Transferencias" }} />

        <View style={styles.filtersBar}>
          <TextInput
            placeholder="Buscar"
            style={styles.searchInput}
            onSubmitEditing={event => setSearch(event.nativeEvent.text)}
          />
          <Pressable>
            <Icon name="filter" size={24} color="#666" />
          </Pressable>
        </View>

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

  filtersBar: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    borderColor: "#222",
    marginBottom: 4,
  },

  searchInput: {
    flex: 1,
  },
});
