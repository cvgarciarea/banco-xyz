import type { Transfer } from "@/mocks/transfers";
import { formatDate } from "@/utils/formatDate";
import { Text, View } from "react-native";
import { styles } from "./TransferItem.styles";

type TransferItemProps = {
  transfer: Omit<Transfer, "recipientDocument">;
};

const TransferItem = ({ transfer }: TransferItemProps) => (
  <View style={styles.tranferItem}>
    <View>
      <Text>
        {transfer.value < 0 ? "Le enviaste a" : "Te envió"} {transfer.payeer.name}
      </Text>
      <Text>{formatDate(transfer.date)}</Text>
    </View>

    <Text style={[styles.value, transfer.value < 0 ? styles.negative : styles.positive]}>
      {transfer.currency} {transfer.value}
    </Text>
  </View>
);

export default TransferItem;
