import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  card: {
    backgroundColor: "#adf",
    borderRadius: 4,
    padding: 10,
    flexDirection: "row",
    width: "100%",
    marginVertical: 16,
  },

  cardCentered: {
    justifyContent: "center",
    alignItems: "center",
  },

  contentWrapper: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
  },

  textsWrapper: {
    flex: 1,
  },

  textsWrapperRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  textsWrapperCol: {
    flexDirection: "column",
    justifyContent: "center",
  },

  label: {
    marginRight: 12,
    fontSize: 14,
  },

  currency: {
    marginRight: 4,
  },

  amount: {
    fontWeight: "bold",
  },
});
