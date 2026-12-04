import { ActivityIndicator, Text, View } from "react-native";
import { styles } from "./BalanceCard.styles";
import type { BalanceCardProps } from "./BalanceCard.types";

export default function BalanceCard({ isLoading, isError, balance, orientation = "vertical" }: BalanceCardProps) {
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
        </View>
      )}
    </View>
  );
}
