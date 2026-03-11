import { useState, useEffect } from "react";
import { View, Text, FlatList } from "react-native";
import { StatusBar } from "expo-status-bar";

import ShoppingItem from "./types/ShoppingItem";
import ItemAdder from "./components/ItemAdder";
import ShoppingItemDisplay from "./components/ShoppingItemDisplay";
import {
  firestore,
  collection,
  doc,
  addDoc,
  SHOPPING_ITEMS,
  serverTimestamp,
  query,
  orderBy,
  onSnapshot,
  updateDoc,
  deleteDoc,
} from "./firebase/firebaseConfig";
import globalStyles from "./global";

export default function App() {
  const [shoppingItems, setShoppingItems] = useState<ShoppingItem[]>([]);

  useEffect(() => {
    const colRef = collection(firestore, SHOPPING_ITEMS);
    const q = query(colRef, orderBy("createdAt", "asc"));
    const unsubscribe = onSnapshot(
      q,
      (snap) => {
        const rows: ShoppingItem[] = snap.docs.map((d) => {
          const data = d.data() as any;
          return {
            id: d.id,
            title: data.title,
            amount: data.amount,
            bought: data.bought,
          } as ShoppingItem;
        });
        setShoppingItems(rows);
      },
      (err) => {
        console.error("onSnapshot error", err);
      },
    );
    return () => {
      unsubscribe();
    };
  }, []);

  async function handleAddItem(title: string, amount: number) {
    if (title.trim()) {
      try {
        const colRef = collection(firestore, SHOPPING_ITEMS);
        await addDoc(colRef, {
          title: title,
          amount: amount,
          bought: false,
          createdAt: serverTimestamp(),
        });
      } catch (err) {
        console.error("Failed to save item", err);
      }
    }
  }

  async function handleBuyItem(id: string, bought: boolean) {
    try {
      await updateDoc(doc(firestore, SHOPPING_ITEMS, id), {
        bought: !bought,
      });
    } catch (error) {
      console.error("Error updating item:", error);
      throw error;
    }
  }

  async function handleRemoveItem(id: string) {
    try {
      await deleteDoc(doc(firestore, SHOPPING_ITEMS, id));
    } catch (error) {
      console.error("Error removing item:", error);
      throw error;
    }
  }

  return (
    <View style={globalStyles.container}>
      <StatusBar style="auto" />
      <View style={globalStyles.titleContainer}>
        <Text style={globalStyles.title}>Shopping List</Text>
      </View>
      <ItemAdder onPress={(title, amount) => handleAddItem(title, amount)} />
      <FlatList
        data={shoppingItems}
        keyExtractor={(item) => item.id}
        contentContainerStyle={globalStyles.itemFlatlist}
        renderItem={({ item }) => (
          <ShoppingItemDisplay
            title={item.title}
            amount={item.amount}
            bought={item.bought}
            onPress={() => handleBuyItem(item.id, item.bought)}
            onRemove={() => {
              console.log(item);
              handleRemoveItem(item.id);
            }}
          />
        )}
      />
    </View>
  );
}
