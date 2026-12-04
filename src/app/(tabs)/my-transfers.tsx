import { getMyTransfers } from "@/api/getMyTransfers";
import FAB from "@/components/FAB";
import FiltersModal, { type Filters } from "@/components/FiltersModal";
import SafeAreaView from "@/components/SafeAreaView";
import TransferItem from "@/components/TransferItem";
import { useAuth } from "@/contexts/Auth";
import { transfersKeyFactory } from "@/utils/queryKeyFactory";
import Icon from "@react-native-vector-icons/material-design-icons";
import { useQuery } from "@tanstack/react-query";
import { router, Stack } from "expo-router";
import { useCallback, useMemo, useState } from "react";
import { FlatList, Pressable, RefreshControl, StyleSheet, Text, TextInput, View } from "react-native";

export default function MyTransfers() {
  const { user, token } = useAuth();

  const [low, setLow] = useState<number | null>(null);
  const [high, setHigh] = useState<number | null>(null);
  const [dateStart, setDateStart] = useState<Date | null>(null);
  const [dateEnd, setDateEnd] = useState<Date | null>(null);

  const [search, setSearch] = useState("");
  const [filtersVisible, setFiltersVisible] = useState(false);

  const {
    data: transfers,
    isRefetching,
    isLoading,
    refetch,
  } = useQuery({
    enabled: !!token,
    queryKey: transfersKeyFactory.withFilters({ userId: user?.id!, search, low, high, dateStart, dateEnd }),
    queryFn: () => getMyTransfers({ token: token!, search, low, high, dateStart, dateEnd }),
  });

  const onRefresh = useCallback(() => {
    refetch();
  }, [refetch]);

  const onSubmitFilters = useCallback((filters: Filters) => {
    setFiltersVisible(false);
    setLow(filters.valueRangeLow);
    setHigh(filters.valueRangeHigh);
    setDateStart(filters.dateRangeStart);
    setDateEnd(filters.dateRangeEnd);
  }, []);

  const emptyComponent = useMemo(() => {
    if (isRefetching || isLoading) {
      return undefined;
    }

    const filtersApplied = low || high || dateStart || dateEnd;

    return (
      <View style={styles.emptyCardWrapper}>
        <View style={styles.emptyCard}>
          <Icon name={filtersApplied ? "filter-off" : "database-off"} size={64} color="#aaa" />
          <Text style={styles.emptyLabel}>
            {filtersApplied
              ? "No se encontraron resultados, intente cambiando los filtros."
              : "Usted no tiene transferencias"}
          </Text>
        </View>
      </View>
    );
  }, [isRefetching, isLoading, low, high, dateStart, dateEnd]);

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

          <Pressable onPress={() => setFiltersVisible(true)}>
            <Icon name="filter" size={24} color="#666" />
          </Pressable>
        </View>

        <FlatList
          refreshControl={<RefreshControl refreshing={isLoading || isRefetching} onRefresh={onRefresh} />}
          data={Array.isArray(transfers) ? transfers : []}
          keyExtractor={transfer => transfer.id}
          renderItem={({ item }) => <TransferItem transfer={item} />}
          ListEmptyComponent={emptyComponent}
        />
      </View>

      <FAB onPress={() => router.push("/transfer")} />

      <FiltersModal visible={filtersVisible} onDismiss={() => setFiltersVisible(false)} onSubmit={onSubmitFilters} />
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

  emptyCardWrapper: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  emptyCard: {
    paddingHorizontal: 48,
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    minHeight: 300,
  },

  emptyLabel: {
    textAlign: "center",
    color: "#aaa",
    marginTop: 8,
  },
});
