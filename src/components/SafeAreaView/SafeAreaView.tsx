import { SafeAreaProvider, SafeAreaView as SafeAreaViewC } from "react-native-safe-area-context";
import { styles } from "./SafeAreaView.styles";
import type { SafeAreaViewProps } from "./SafeAreaView.types";

const SafeAreaView = ({ children }: SafeAreaViewProps) => (
  <SafeAreaProvider>
    <SafeAreaViewC style={styles.safeArea}>{children}</SafeAreaViewC>
  </SafeAreaProvider>
);

export default SafeAreaView;
