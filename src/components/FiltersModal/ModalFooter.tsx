import { Pressable, Text, View } from "react-native";
import { styles } from "./FiltersModal.styles";

const ModalFooter = ({ onCancel, onOk }: { onCancel: () => void; onOk: () => void }) => {
  return (
    <View style={styles.footer}>
      <Pressable onPress={onOk}>
        <Text>Filtrar</Text>
      </Pressable>
      <Pressable onPress={onCancel}>
        <Text>Cancelar</Text>
      </Pressable>
    </View>
  );
};

export default ModalFooter;
