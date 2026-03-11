import { Text, Pressable, View } from "react-native";

import globalStyles from "../global";

type ShoppingItemProps = {
  title: string;
  amount: number;
  bought: boolean;
  onPress: () => void;
  onRemove: () => void;
};

export default function ShoppingItemDisplay({
  title,
  amount,
  bought,
  onPress,
  onRemove,
}: ShoppingItemProps) {
  return (
    <View style={globalStyles.itemContainer}>
      <Pressable onPress={onPress}>
        <Text
          style={!bought ? globalStyles.itemText : globalStyles.boughtItemText}
        >
          {title} - {amount}
        </Text>
      </Pressable>
      <Pressable onPress={onRemove}>
        <Text style={globalStyles.removeIcon}>🗑️</Text>
      </Pressable>
    </View>
  );
}
