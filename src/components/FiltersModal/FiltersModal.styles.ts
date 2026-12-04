import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.4)",
    justifyContent: "center",
    alignItems: "center",
  },

  contentWrapper: {
    width: "90%",
    backgroundColor: "white",
    borderRadius: 12,
    paddingHorizontal: "5%",
  },

  labelWrapper: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
  },

  label: {
    color: "#666",
    marginBottom: 4,
    maxWidth: "85%",
  },

  cleanButton: {
    padding: 4,
  },

  selectedTrack: {
    backgroundColor: "#2196F3",
  },

  unselectedTrack: {
    backgroundColor: "#CECECE",
  },

  thumb: {
    backgroundColor: "white",
  },

  dateRangeHost: {
    flex: 1,
    minHeight: 400,
  },

  header: {
    width: "100%",
    alignItems: "center",
    justifyContent: "space-between",
    flexDirection: "row",
    paddingVertical: 16,
  },

  footer: {
    width: "100%",
    flexDirection: "row-reverse",
    paddingVertical: 16,
    gap: 16,
  },
});
