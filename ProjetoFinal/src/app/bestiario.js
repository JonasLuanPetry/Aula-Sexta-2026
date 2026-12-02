import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  Button,
  Pressable,
  FlatList,
  TextInput,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Link, Stack } from "expo-router";
import * as SQLite from "expo-sqlite";

const API_URL = "https://6b0c6f274c1437f1e5155b8b.mockapi.io/Zoo/criaturas";

export default function Bestiario() {
  const [criaturas, setCriaturas] = useState([]);
  const [nomeCriatura, setNomeCriatura] = useState("");
  const [perigoCriatura, setPerigoCriatura] = useState("");
  const [habitatCriatura, setHabitatCriatura] = useState("");
  const [poderCriatura, setPoderCriatura] = useState("");
  const [idEditando, setIdEditando] = useState(0);
  const [erro, setErro] = useState("");

  async function buscarCriaturas() {
    const resposta = await fetch(API_URL);
    const dados = await resposta.json();
    setCriaturas(dados);
  }

  async function salvarCriatura() {
  const perigoNumero = Number(perigoCriatura);
  if (nomeCriatura === "") {
    setErro("Preencha o nome da criatura!");
  } else if (habitatCriatura === "") {
    setErro("Preencha o habitat da criatura!");
  } else if (perigoNumero < 1 || perigoNumero > 5) {
    setErro("Informe um nível de perigo entre 1 e 5!");
  } else {
    setErro("");

      if (idEditando === 0) {
        await fetch(API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            nome: nomeCriatura,
            perigo: perigoNumero,
            habitat: habitatCriatura,
            poder: poderCriatura,
          }),
        });
      } else {
        await fetch(API_URL + "/" + idEditando, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            nome: nomeCriatura,
            perigo: perigoNumero,
            habitat: habitatCriatura,
            poder: poderCriatura,
          }),
        });

        setIdEditando(0);
      }

      setNomeCriatura("");
      setHabitatCriatura("");
      setPerigoCriatura("");
      setPoderCriatura("");
      buscarCriaturas();
    }
  }

  async function excluir(id) {
    await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });
    buscarCriaturas();
  }

  async function editar(item) {
    setIdEditando(item.id);
    setNomeCriatura(item.nome);
    setHabitatCriatura(item.habitat);
    setPerigoCriatura(item.perigo);
    setPoderCriatura(item.poder);
  }

  useEffect(() => {
    buscarCriaturas();
  }, []);

  return (
    <SafeAreaView style={styles.tela} edges={["bottom"]}>
      <Stack.Screen options={{ title: "Minhas Criaturas" }} />

      <TextInput
        style={styles.campo}
        placeholderTextColor="#B9B6A7"
        value={nomeCriatura}
        onChangeText={setNomeCriatura}
        placeholder="Nome da criatura"
      />
      <TextInput
        style={styles.campo}
        placeholderTextColor="#B9B6A7"
        value={habitatCriatura}
        onChangeText={setHabitatCriatura}
        placeholder="Habitat da criatura"
      />
      <TextInput
        style={styles.campo}
        placeholderTextColor="#B9B6A7"
        value={perigoCriatura}
        onChangeText={setPerigoCriatura}
        keyboardType="numeric"
        placeholder="Nível de perigo (1 a 5)"
      />
      <TextInput
        style={styles.campo}
        placeholderTextColor="#B9B6A7"
        value={poderCriatura}
        onChangeText={setPoderCriatura}
        placeholder="Poder da criatura (opcional)"
      />

      <Button title="Salvar Criatura" color="#C9A55C" onPress={salvarCriatura} />

      <Text style={styles.erro}>{erro}</Text>

      <FlatList
        style={styles.lista}
        data={criaturas}
        renderItem={({ item }) => (
          <View style={[styles.item, styles.itemControlar]}>
            <Text style={styles.itemTexto}> {item.id} - {item.nome} - {item.habitat} - {item.perigo} - {item.poder} </Text>
            <View style={styles.botoesControlar}>
              <Button title="🗑️" color="#A83232" onPress={() => excluir(item.id)} />
              <Button title="🖊" color="#C9A55C" onPress={() => editar(item)} />
            </View>
          </View>
        )} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: "#181C18",
    paddingHorizontal: 16,
    paddingTop: 16,
  },

  campo: {
    borderWidth: 1,
    borderColor: "#C9A55C",
    borderRadius: 12,
    backgroundColor: "#303A32",
    padding: 12,
    fontSize: 16,
    color: "#F0E6D2",
    marginBottom: 12,
  },

  lista: {
    flex: 1,
    marginTop: 16,
  },

  erro: {
    marginTop: 16,
    color: "#FF7777",
  },

  item: {
    backgroundColor: "#303A32",
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
  },

  itemTexto: {
    fontSize: 15,
    color: "#F0E6D2",
  },
});