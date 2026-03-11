import React, { useState } from "react";
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from "react-native";

type ModalDropdownProps = {
  data: Array<any>;
  onSelect: (item: any) => void;
};

const ModalDropdown = ({ data, onSelect }: ModalDropdownProps) => {
  const [isModalVisible, setModalVisible] = useState<boolean>(false);
  const [selectedValue, setSelectedValue] = useState<number>(1);

  const toggleModal = () => setModalVisible(!isModalVisible);

  const handleSelect = (item: any) => {
    setSelectedValue(item);
    onSelect(item);
    toggleModal();
  };

  return (
    <View>
      <TouchableOpacity style={styles.button} onPress={toggleModal}>
        <Text style={styles.buttonText}>{selectedValue}</Text>
      </TouchableOpacity>

      <Modal visible={isModalVisible} transparent animationType="slide">
        <View style={styles.modalBackground}>
          <View style={styles.modalContent}>
            <FlatList
              data={data}
              keyExtractor={(item, index) => index.toString()}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.option}
                  onPress={() => handleSelect(item)}
                >
                  <Text style={styles.optionText}>{item}</Text>
                </TouchableOpacity>
              )}
            />
            <TouchableOpacity style={styles.closeButton} onPress={toggleModal}>
              <Text style={styles.closeText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  button: {
    padding: 16,
    backgroundColor: "#f4f4f4",
    borderRadius: 6,
  },

  buttonText: {
    textAlign: "center",
  },

  modalBackground: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
  },

  modalContent: {
    width: "80%",
    height: "70%",
    backgroundColor: "white",
    borderRadius: 10,
    padding: 20,
  },

  option: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
  },

  optionText: {
    fontSize: 18,
  },

  closeButton: {
    marginTop: 10,
    padding: 10,
    backgroundColor: "#3359d8",
    borderRadius: 6,
  },

  closeText: {
    color: "white",
    textAlign: "center",
  },
});

export default ModalDropdown;
