// src/screens/CategoriaScreen.js
import { useState } from "react";
import {
  FlatList,
  Image,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import CardItem from "../components/CardItem";
import { produtosMock } from "../data/produtosMock";

export default function CategoriaProduto({ route }) {
  const { categoria } = route.params;

  const [modalVisible, setModalVisible] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  const handleItemPress = (item) => {
    setSelectedItem(item);
    setModalVisible(true);
  };

  // Filtra os produtos pela categoria passada
  const itens = produtosMock.filter(
    (produto) => produto.categoria === categoria
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{categoria}</Text>
      <FlatList
        data={itens}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <CardItem item={item} onPress={() => handleItemPress(item)} />
        )}
      />
      {/* Modal para detalhes do item pode ser implementado aqui */}
      <Modal
        visible={modalVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <ScrollView>
              {selectedItem && (
                <>
                  <Image
                    source={
                      typeof selectedItem.imagem === "string"
                        ? { uri: selectedItem.imagem }
                        : selectedItem.imagem
                    }
                    style={styles.modalImage}
                  />

                  <Text style={styles.modalTitle}>{selectedItem.nome}</Text>
                  <Text>{selectedItem.descricao}</Text>
                  <Text>Preço: R$ {selectedItem.preco.toFixed(2)}</Text>
                  {selectedItem.ingredientes && (
                    <Text>
                      Ingredientes: {selectedItem.ingredientes.join(", ")}
                    </Text>
                  )}
                  {selectedItem.preparo && (
                    <Text>Preparo: {selectedItem.preparo}</Text>
                  )}
                  {selectedItem.alergicos && (
                    <Text>Alérgenos: {selectedItem.alergicos.join(", ")}</Text>
                  )}
                </>
              )}

              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Text style={{ color: "blue", marginTop: 20 }}>Fechar</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 16,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  modalContent: {
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: 16,
    maxHeight: "80%",
    width: "100%",
  },
  modalImage: {
    width: "100%",
    height: 200,
    borderRadius: 8,
    marginBottom: 12,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 8,
  },
});
