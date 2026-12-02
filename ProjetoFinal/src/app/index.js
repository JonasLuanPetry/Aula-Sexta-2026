import { Link, Stack } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Inicio() {
  return (
    <SafeAreaView style={styles.tela} edges={["bottom"]}>
      <Stack.Screen options={{ title: "Zoo - Bestiário" }} />

      <View style={styles.cabecalho}>
        <View style={styles.cabecalho}>
          <Text style={styles.saudacao}>Olá, Visitante do Bestiário</Text>
          <Text style={styles.subtitulo}>Bem-vindo ao Zoo</Text>
        </View>
      </View>

      <View style={styles.cartao}>
        <Text style={styles.cartaoTitulo}>Bestiário de Criaturas</Text>
        <Text style={styles.detalhe}>Conheça e Catalogue as suas Criaturas!</Text>
        <Link href="/bestiario" style={styles.link}>
          Abrir Bestiário →
        </Link>
      </View>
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

  cabecalho: {
    alignItems: "center",
    marginBottom: 20,
  },

  saudacao: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#C9A55C",
  },

  subtitulo: {
    fontSize: 14,
    color: "#F0E6D2",
    marginTop: 2,
  },

  cartao: {
    backgroundColor: "#303A32",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    gap: 6,
  },

  cartaoTitulo: {
    fontSize: 16,
    fontWeight: "600",
    color: "#C9A55C",
  },

  detalhe: {
    fontSize: 14,
    color: "#F0E6D2",
  },

  link: {
    fontSize: 15,
    fontWeight: "600",
    color: "#C9A55C",
    marginTop: 4,
  },
});