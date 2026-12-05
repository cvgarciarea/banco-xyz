import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    padding: 16,
    gap: 8,
    flexGrow: 1,
  },

  label: {
    fontSize: 14,
    fontWeight: "600",
    marginTop: 8,
  },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
  },

  row: {
    flexDirection: "row",
    gap: 8,
  },

  switchRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 8,
  },

  option: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 16,
  },

  optionSelected: {
    backgroundColor: "#2196F3",
    borderColor: "#2196F3",
  },

  optionTextSelected: {
    color: "#fff",
  },

  error: {
    color: "red",
    fontSize: 12,
  },

  button: {
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    padding: 14,
    flexDirection: "row",
    gap: 8,
  },

  submitButton: {
    backgroundColor: "#2196F3",
  },

  buttonDisabled: {
    backgroundColor: "#999",
  },

  dateButton: {
    backgroundColor: "#dadada",
  },

  buttonText: {
    color: "#fff",
    fontWeight: "600",
  },
});
