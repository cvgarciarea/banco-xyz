import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  card: {
    borderRadius: 8,
    padding: 16,
    flexDirection: "row",
    width: "100%",
    marginVertical: 16,
    borderWidth: 1,
    borderColor: "#666",
    justifyContent: "space-between",
    alignItems: "center",
  },

  cardCentered: {
    justifyContent: "center",
    alignItems: "center",
  },

  label: {
    marginRight: 8,
    fontSize: 14,
    color: "#666",
  },

  user: {
    fontWeight: "bold",
  },

  email: {
    color: "#666",
  },

  balanceWrapper: {
    flexDirection: "row",
    alignItems: "center",
  },

  amount: {
    fontWeight: "bold",
    fontSize: 22,
  },
});
