import { useAuth } from "@/src/contexts/AuthContext";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Alert,
  Dimensions,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";
import { useAgregarCarro, useCarros } from "../../src/hooks/useCarros";

export default function App() {
  const [marca, setMarca] = useState("");
  const { data: carros } = useCarros();
  const agregarMutation = useAgregarCarro();
  const { signOut } = useAuth();
  const router = useRouter();

  const agregar = () => {
    agregarMutation.mutate(marca, { onSuccess: () => setMarca("") });
  };

  const handleLogout = async () => {
    Alert.alert(
      "Cerrar Sesión",
      "¿Estás seguro de que quieres cerrar sesión?",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Cerrar Sesión",
          style: "destructive",
          onPress: async () => {
            await signOut();
            router.replace("/(auth)/login");
          },
        },
      ],
    );
  };

  //Estado para almacenar la lista de carros de mockupApi
  // const [carros, setCarros] = useState<Carro[]>([]); //Estado para almacenar el valor del input de marca
  //Estado para manejar el texto ingresado en el input
  // const [marca, setMarca] = useState(""); //Función para cargar los carros desde la API

  //Get para traer informacion y montarla sobre un compónente
  // useEffect(() => {
  //Actualizar el useEffect para que consuma el servicio y poner un console log que indique
  //   console.log('GET ejecutado-se fue a la red')
  //    carrosService.getAll().then(setCarros)
  //fetch(URL) //Llamada a la Api
  //  .then((res) => res.json()) //Convertir la respuesta a formato JSON
  //  .then(setCarros); //Gurda el estado de carros
  // }, []);

  //Funcion para agregar un nuevo carro
  // const agregar = async () => {
  //   const nuevo = await carrosService.add(marca)
  //   setCarros(prev=>[...prev,nuevo])
  //   setMarca('Post ejecutando -se fue a la red')
  // }
  //const res = await fetch(URL, {
  //Llamada a la API para agregar un nuevo carro
  //  method: "POST", //Indficar el metodo http a usar
  //  headers: {
  //    "Content-Type": "application/json",
  //  }, //Indicar que enviamos json
  //Enviar la marca escrita en el input
  //  body: JSON.stringify({ marca }),
  //});
  //Parseo del carro creado
  //  const nuevo: Carro = await res.json();
  //Actualizar la lista agregando un nuevo carro(...)
  //Para copiar los elementos del array en un nuevo array
  //  setCarros((prev) => [...prev, nuevo]); //Actualizar el estado de marca para limpiar el input
  //Limpiar el input
  //  setMarca("");
  //};
  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <View style={styles.headerContent}>
            <Ionicons name="car-sport-outline" size={40} color="#1e40af" />
            <Text style={styles.headerTitle}>Mis Carros</Text>
          </View>
          <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
            <Ionicons name="log-out-outline" size={24} color="#ef4444" />
          </TouchableOpacity>
        </View>

        <View style={styles.addCarSection}>
          <Text style={styles.sectionTitle}>Agregar Nuevo Carro</Text>
          <View style={styles.inputContainer}>
            <Ionicons
              name="car-outline"
              size={20}
              color="#6b7280"
              style={styles.inputIcon}
            />
            <TextInput
              value={marca}
              onChangeText={setMarca}
              style={styles.input}
              placeholder="Ingresa la marca del carro"
              placeholderTextColor="#9ca3af"
            />
          </View>
          <TouchableOpacity
            style={[styles.addButton, !marca && styles.addButtonDisabled]}
            onPress={agregar}
            disabled={!marca}
          >
            <Ionicons
              name="add-circle-outline"
              size={20}
              color="white"
              style={styles.buttonIcon}
            />
            <Text style={styles.addButtonText}>Agregar Carro</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.carsSection}>
          <Text style={styles.sectionTitle}>
            <Ionicons name="list-outline" size={20} color="#1e40af" /> Lista de
            Carros
          </Text>
          {carros && carros.length > 0 ? (
            <View style={styles.carsList}>
              {carros.map((item) => (
                <View key={item.id} style={styles.carItem}>
                  <View style={styles.carIcon}>
                    <Ionicons name="car-outline" size={24} color="#1e40af" />
                  </View>
                  <View style={styles.carInfo}>
                    <Text style={styles.carId}>#{item.id}</Text>
                    <Text style={styles.carBrand}>{item.marca}</Text>
                  </View>
                  <TouchableOpacity style={styles.carMenu}>
                    <Ionicons
                      name="ellipsis-vertical-outline"
                      size={20}
                      color="#6b7280"
                    />
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          ) : (
            <View style={styles.emptyState}>
              <Ionicons name="car-sport-outline" size={60} color="#d1d5db" />
              <Text style={styles.emptyText}>No hay carros registrados</Text>
              <Text style={styles.emptySubtext}>
                Agrega tu primer carro para comenzar
              </Text>
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const { width, height } = Dimensions.get("window");

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc",
  },
  scrollContent: {
    flexGrow: 1,
    padding: width > 600 ? 30 : 20,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 30,
    paddingTop: 20,
  },
  headerContent: {
    flexDirection: "row",
    alignItems: "center",
  },
  headerTitle: {
    fontSize: width > 600 ? 28 : 24,
    fontWeight: "bold",
    color: "#1f2937",
    marginLeft: 12,
  },
  logoutButton: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: "rgba(239, 68, 68, 0.1)",
  },
  addCarSection: {
    backgroundColor: "white",
    borderRadius: 16,
    padding: width > 600 ? 30 : 20,
    marginBottom: 25,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1f2937",
    marginBottom: 20,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#e5e7eb",
    borderRadius: 12,
    marginBottom: 16,
    backgroundColor: "#f9fafb",
  },
  inputIcon: {
    paddingHorizontal: 15,
  },
  input: {
    flex: 1,
    padding: 16,
    fontSize: 16,
    color: "#1f2937",
  },
  addButton: {
    flexDirection: "row",
    backgroundColor: "#1e40af",
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#1e40af",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  addButtonDisabled: {
    backgroundColor: "#9ca3af",
    shadowOpacity: 0,
  },
  buttonIcon: {
    marginRight: 8,
  },
  addButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
  carsSection: {
    backgroundColor: "white",
    borderRadius: 16,
    padding: width > 600 ? 30 : 20,
    marginBottom: 25,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  carsList: {
    gap: 12,
  },
  carItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f9fafb",
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  carIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "rgba(30, 64, 175, 0.1)",
    justifyContent: "center",
    alignItems: "center",
  },
  carInfo: {
    flex: 1,
    marginLeft: 16,
  },
  carId: {
    fontSize: 12,
    color: "#6b7280",
    fontWeight: "500",
  },
  carBrand: {
    fontSize: 16,
    color: "#1f2937",
    fontWeight: "bold",
    marginTop: 2,
  },
  carMenu: {
    padding: 8,
  },
  emptyState: {
    alignItems: "center",
    padding: 40,
  },
  emptyText: {
    fontSize: 18,
    color: "#6b7280",
    fontWeight: "bold",
    marginTop: 16,
  },
  emptySubtext: {
    fontSize: 14,
    color: "#9ca3af",
    marginTop: 8,
  },
});
