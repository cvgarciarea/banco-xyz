import type { Transfer } from "@/mocks/transfers";
import { formatDate } from "@/utils/formatDate";
import { Text, View } from "react-native";
import { styles } from "./TransferItem.styles";

type TransferItemProps = {
  transfer: Transfer;
};

const TransferItem = ({ transfer }: TransferItemProps) => {
  return (
    <View style={styles.tranferItem}>
      <Text>{formatDate(transfer.date)}</Text>

      <Text style={[styles.value, styles.negative]}>
        {transfer.currency} {transfer.value}
      </Text>
    </View>
  );
};

export default TransferItem;
