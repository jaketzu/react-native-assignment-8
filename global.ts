import { StyleSheet } from "react-native";

const globalStyles = StyleSheet.create({
  container: {
    display: "flex",
    backgroundColor: "#fff",
    gap: 12,
    marginHorizontal: 16,
  },

  titleContainer: {
    paddingVertical: 24,
  },

  title: {
    fontSize: 24,
  },

  addItemContainer: {
    flexDirection: "column",
    justifyContent: "space-between",
    gap: 4,
  },

  addItemInputRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 4,
  },

  addItemTextInput: {
    padding: 10,
    fontSize: 18,
    backgroundColor: "white",
    borderRadius: 6,
    flexGrow: 1,
    borderWidth: 1,
    borderColor: "#000",
  },

  addItemButton: {
    padding: 12,
    borderRadius: 6,
    backgroundColor: "#3359d8",
    fontSize: 18,
  },

  addItemButtonText: {
    color: "white",
    textAlign: "center",
  },

  itemFlatlist: {
    gap: 12,
  },

  itemContainer: {
    padding: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderRadius: 6,
    backgroundColor: "#f4f4f4",
  },

  itemText: {
    textDecorationLine: "none",
    fontSize: 18,
  },

  boughtItemText: {
    textDecorationLine: "line-through",
    fontSize: 18,
  },

  removeIcon: {
    fontSize: 24,
  },
});

export default globalStyles;
