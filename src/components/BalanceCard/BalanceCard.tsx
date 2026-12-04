import { router } from "expo-router";
import { useCallback } from "react";
import { ActivityIndicator, Button, Text, View } from "react-native";
import { styles } from "./BalanceCard.styles";
import type { BalanceCardProps } from "./BalanceCard.types";

export default function BalanceCard({
  isLoading,
  isError,
  balance,
  showTransfersButton = true,
  orientation = "vertical",
}: BalanceCardProps) {
  const onNavigateToTransfersList = useCallback(() => {
    router.push("/my-transfers");
  }, []);

  if (isLoading) {
    return (
      <View style={[styles.card, styles.cardCentered]}>
        <ActivityIndicator size={40} />
      </View>
    );
  }

  if (isError) {
    return (
      <View style={[styles.card, styles.cardCentered]}>
        <Text>Error</Text>
      </View>
    );
  }

  return (
    <View style={styles.card}>
      {balance && "currency" in balance && (
        <View style={styles.contentWrapper}>
          <View
            style={[
              styles.textsWrapper,
              orientation === "horizontal" ? styles.textsWrapperRow : styles.textsWrapperCol,
            ]}
          >
            <Text style={styles.label}>Cuenta:</Text>
            <View style={{ flexDirection: "row", marginRight: 16 }}>
              <Text style={styles.currency}>{balance.currency}</Text>
              <Text style={styles.amount}>{balance.accountBalance}</Text>
            </View>
          </View>

          {showTransfersButton && <Button title="->" onPress={onNavigateToTransfersList} />}
        </View>
      )}
    </View>
  );
}
