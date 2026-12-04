import Icon from "@react-native-vector-icons/material-design-icons";
import { Pressable } from "react-native";
import { styles } from "./FAB.styles";
import type { FABProps } from "./FAB.types";

const FAB = ({ iconName = "plus", onPress }: FABProps) => (
  <Pressable style={styles.fab} onPress={onPress}>
    <Icon name={iconName ?? "plus"} size={24} color="white" />
  </Pressable>
);

export default FAB;
