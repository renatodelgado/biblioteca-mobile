// app/(tabs)/index.tsx — VERSÃO LINDA E MODERNA (2025)
import { useFocusEffect } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { BookBookmarkIcon, BookOpenTextIcon, BooksIcon, HandArrowDownIcon, PlusIcon } from "phosphor-react-native";
import { useCallback, useState } from "react";
import { ActivityIndicator, Alert, FlatList, RefreshControl, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { api } from "../../api/cliente";
import LivroCard from "../../components/LivroCard";
import { Livro } from "../../types/livro";

export default function HomeScreen() {
  const [livros, setLivros] = useState<Livro[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const totalLivros = livros.length;
  const disponiveis = livros.filter(l => l.disponivel).length;
  const emprestados = totalLivros - disponiveis;

  const carregarLivros = async () => {
    try {
      const data = await api.getLivros();
      setLivros(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useFocusEffect(useCallback(() => { carregarLivros(); }, []));

  const handleDelete = async (id: number) => {
    Alert.alert("Excluir livro", "Tem certeza?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Excluir", style: "destructive", onPress: async () => {
          try {
            await api.deleteLivro(id);
            setLivros(prev => prev.filter(l => l.id !== id));
          } catch { Alert.alert("Erro", "Não foi possível excluir."); }
        }
      },
    ]);
  };

  if (loading) {
    return (
      <LinearGradient colors={["#3b82f6", "#1e40af"]} style={styles.center}>
        <ActivityIndicator size="large" color="white" />
        <Text style={{ color: "white", marginTop: 16, fontSize: 16 }}>Carregando sua biblioteca...</Text>
      </LinearGradient>
    );
  }

  return (
    <LinearGradient colors={["#3b82f6", "#1e40af", "#1e293b"]} style={{ flex: 1 }}>
      <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.header}>
          <View>
            <Text style={styles.welcome}>Minha Biblioteca</Text>
            <Text style={styles.subtitle}>Gerencie seus livros com estilo</Text>
          </View>
          <BookOpenTextIcon size={40} color="white" weight="duotone" />
        </View>

        <View style={styles.statsContainer}>
          <View style={styles.statCard}><BookBookmarkIcon size={28} color="#10b981" weight="bold" /><Text style={styles.statNumber}>{totalLivros}</Text><Text style={styles.statLabel}>Total</Text></View>
          <View style={styles.statCard}><BooksIcon size={28} color="#fff" weight="bold" /><Text style={styles.statNumber}>{disponiveis}</Text><Text style={styles.statLabel}>Disponíveis</Text></View>
          <View style={styles.statCard}><HandArrowDownIcon size={28} color="#f87171" weight="bold" /><Text style={styles.statNumber}>{emprestados}</Text><Text style={styles.statLabel}>Emprestados</Text></View>
        </View>

        <View style={styles.listContainer}>
          <Text style={styles.sectionTitle}>{totalLivros === 0 ? "Nenhum livro ainda" : "Meus Livros"}</Text>
          <FlatList
            data={livros}
            keyExtractor={(item) => item.id.toString()}
            refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); carregarLivros(); }} tintColor="#3b82f6" />}
            renderItem={({ item }) => <LivroCard livro={item} onDelete={handleDelete} />}
            ListEmptyComponent={
              <View style={styles.emptyContainer}>
                <BookOpenTextIcon size={64} color="#94a3b8" weight="duotone" />
                <Text style={styles.emptyText}>Sua biblioteca está vazia</Text>
                <Text style={styles.emptySubtext}>Toque no botão "+" para adicionar seu primeiro livro!</Text>
              </View>
            }
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{
              paddingTop: 20,
              paddingBottom: 120,
            }}
          />
        </View>


        <View style={styles.fabContainer}>
          <TouchableOpacity
            onPress={() => router.push("/add")}
            style={styles.fab}
            activeOpacity={0.8}
          >
            <LinearGradient colors={["#60a5fa", "#3b82f6"]} style={styles.fabInner}>
              <PlusIcon size={28} weight="bold" color="white" />
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", padding: 24, paddingTop: 12 },
  welcome: { fontSize: 32, fontWeight: "bold", color: "white" },
  subtitle: { fontSize: 16, color: "#dbeafe", marginTop: 4 },
  statsContainer: { flexDirection: "row", justifyContent: "space-around", paddingHorizontal: 20, marginBottom: 20 },
  statCard: { backgroundColor: "rgba(255,255,255,0.15)", padding: 16, borderRadius: 20, alignItems: "center", minWidth: 100 },
  statNumber: { fontSize: 28, fontWeight: "bold", color: "white", marginTop: 8 },
  statLabel: { fontSize: 12, color: "#dbeafe", marginTop: 4 },
  listContainer: {
    flex: 1,
    backgroundColor: "#f8fafc",
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    paddingTop: 24,
    paddingHorizontal: 16,
    flexGrow: 1,
    paddingBottom: 0,
  }, sectionTitle: { fontSize: 22, fontWeight: "bold", color: "#1e293b", marginBottom: 16 },
  emptyContainer: { alignItems: "center", marginTop: 60 },
  emptyText: { fontSize: 20, fontWeight: "600", color: "#64748b", marginTop: 20 },
  emptySubtext: { fontSize: 16, color: "#94a3b8", marginTop: 8 },
  fabContainer: {
    position: "absolute",
    bottom: 90, // acima das tabs
    right: 20,
  },
  fab: {
    width: 60,
    height: 60,
    borderRadius: 30,
    elevation: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
  },
  fabInner: {
    flex: 1,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
  },
  fabGradient: { flex: 1, borderRadius: 40, justifyContent: "center", alignItems: "center" },
});