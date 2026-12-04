import Icon from "@react-native-vector-icons/material-design-icons";
import { Pressable, Text, View } from "react-native";
import { styles } from "./FiltersModal.styles";

const ModalHeader = ({ title, onClose }: { title: string; onClose: () => void }) => (
  <View style={styles.header}>
    <Text style={{ fontSize: 22 }}>{title}</Text>
    <Pressable onPress={onClose}>
      <Icon name="close" size={22} />
    </Pressable>
  </View>
);

export default ModalHeader;
