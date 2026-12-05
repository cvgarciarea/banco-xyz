import { useAuth } from "@/contexts/Auth";
import { ActivityIndicator, Text, View } from "react-native";
import { styles } from "./BalanceCard.styles";
import type { BalanceCardProps } from "./BalanceCard.types";

export default function BalanceCard({ isLoading, isError, balance }: BalanceCardProps) {
  const { user } = useAuth();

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
      <View>
        <Text style={styles.label}>Propietario:</Text>
        <Text style={styles.user}>{user?.name}</Text>
        <Text style={styles.email}>({user?.email})</Text>
      </View>

      {balance && "currency" in balance && (
        <View style={styles.balanceWrapper}>
          <Text style={styles.label}>{balance.currency}</Text>
          <Text style={styles.amount}>{balance.accountBalance}</Text>
        </View>
      )}
    </View>
  );
}
