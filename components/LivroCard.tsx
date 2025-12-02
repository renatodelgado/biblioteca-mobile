// components/LivroCard.tsx
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { BookOpen, Pencil, Trash } from "phosphor-react-native";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Livro } from "../types/livro";

type Props = {
  livro: Livro;
  onDelete: (id: number) => void;
};

export default function LivroCard({ livro, onDelete }: Props) {
  const router = useRouter();

  return (
    <TouchableOpacity
      activeOpacity={0.95}
      onPress={() => router.push(`/add?id=${livro.id}`)}
      style={styles.container}
    >
      <LinearGradient
        colors={["#ffffff", "#f8fafc"]}
        style={styles.card}
      >
        {/* Capa simbólica */}
        <View style={styles.bookCover}>
          <BookOpen size={40} color="#3b82f6" weight="duotone" />
        </View>

        {/* Informações */}
        <View style={styles.info}>
          <Text style={styles.titulo} numberOfLines={1}>
            {livro.titulo}
          </Text>
          <Text style={styles.autor} numberOfLines={1}>
            por {livro.autor}
          </Text>
          <Text style={styles.details}>
            ISBN: {livro.isbn || "Não informado"}
          </Text>
          <Text style={styles.details}>
            Ano: {livro.anoPublicacao}
          </Text>

          <View style={styles.statusContainer}>
            <View style={[styles.statusBadge, livro.disponivel ? styles.disponivel : styles.indisponivel]}>
              <Text style={styles.statusText}>
                {livro.disponivel ? "Disponível" : "Emprestado"}
              </Text>
            </View>
          </View>
        </View>

        {/* Ações */}
        <View style={styles.actions}>
          <TouchableOpacity
            onPress={(e) => {
              e.stopPropagation();
              router.push(`/add?id=${livro.id}`);
            }}
            style={styles.actionBtn}
          >
            <Pencil size={22} color="#3b82f6" weight="bold" />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={(e) => {
              e.stopPropagation();
              onDelete(livro.id);
            }}
            style={styles.actionBtn}
          >
            <Trash size={22} color="#ef4444" weight="bold" />
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    marginVertical: 10,
  },
  card: {
  flexDirection: "row",
  backgroundColor: "white",
  borderRadius: 20,
  padding: 16,
  marginHorizontal: 16,
  marginVertical: 10,
  elevation: 12,
  shadowColor: "#000",
  shadowOffset: { width: 0, height: 6 },
  shadowOpacity: 0.15,
  shadowRadius: 16,
  borderWidth: 1,
  borderColor: "#e2e8f0",
},
  bookCover: {
    width: 70,
    height: 90,
    backgroundColor: "#eff6ff",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
    borderWidth: 1,
    borderColor: "#bfdbfe",
  },
  info: {
    flex: 1,
    justifyContent: "space-between",
  },
  titulo: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1e293b",
  },
  autor: {
    fontSize: 15,
    color: "#4b5563",
    fontWeight: "600",
    marginTop: 4,
  },
  details: {
    fontSize: 13,
    color: "#64748b",
    marginTop: 4,
  },
  statusContainer: {
    marginTop: 8,
  },
  statusBadge: {
    alignSelf: "flex-start",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  disponivel: {
    backgroundColor: "#dcfce7",
  },
  indisponivel: {
    backgroundColor: "#fee2e2",
  },
  statusText: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#166534",
  },
  actions: {
    justifyContent: "space-between",
    paddingLeft: 12,
  },
  actionBtn: {
    padding: 10,
    backgroundColor: "#f1f5f9",
    borderRadius: 12,
  },
});