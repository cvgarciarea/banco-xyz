import SafeAreaView from "@/components/SafeAreaView";
import TransferForm from "@/components/TransferForm";
import { StyleSheet } from "react-native";

export default function Transfer() {
  return (
    <SafeAreaView>
      <TransferForm />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
});
