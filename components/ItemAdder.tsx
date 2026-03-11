import { useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";

import globalStyles from "../global";
import ModalDropdown from "./ModalDropdown";

type ItemAdderProps = {
  onPress: (title: string, amount: number) => void;
};

export default function ItemAdder({ onPress }: ItemAdderProps) {
  const [textInput, setTextInput] = useState<string>("");
  const [amountInput, setAmountInput] = useState<number>(1);

  return (
    <View style={globalStyles.addItemContainer}>
      <View style={globalStyles.addItemInputRow}>
        <TextInput
          style={globalStyles.addItemTextInput}
          maxLength={32}
          multiline={false}
          value={textInput}
          onChangeText={(value) => {
            setTextInput(value);
          }}
          placeholder="Enter name of item"
        />
        <ModalDropdown
          data={[...Array(100).keys()]}
          onSelect={setAmountInput}
        />
      </View>
      <Pressable
        style={globalStyles.addItemButton}
        onPress={() => {
          onPress(textInput, amountInput);
          setTextInput("");
        }}
      >
        <Text style={globalStyles.addItemButtonText}>Add</Text>
      </Pressable>
    </View>
  );
}
