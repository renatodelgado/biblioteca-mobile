// components/LivroForm.tsx — VERSÃO FINAL E QUE FUNCIONA DE VERDADE
import { LinearGradient } from "expo-linear-gradient";
import { Check } from "phosphor-react-native";
import { StyleSheet, Switch, Text, TextInput, TouchableOpacity, View } from "react-native";

type Props = {
  titulo: string;
  autor: string;
  isbn: string;
  anoPublicacao: string;
  disponivel: boolean;
  onChange: (campo: string, valor: any) => void;
  onSubmit: () => void;
  isSaving?: boolean;
};

export default function LivroForm({
  titulo,
  autor,
  isbn,
  anoPublicacao,
  disponivel,
  onChange,
  onSubmit,
  isSaving = false,
}: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Título do livro</Text>
      <TextInput
        style={styles.input}
        value={titulo}
        onChangeText={(text) => onChange("titulo", text)}
        placeholder="Dom Casmurro"
        placeholderTextColor="#9ca3af"
      />

      <Text style={styles.label}>Autor</Text>
      <TextInput
        style={styles.input}
        value={autor}
        onChangeText={(text) => onChange("autor", text)}
        placeholder="Machado de Assis"
        placeholderTextColor="#9ca3af"
      />

      <Text style={styles.label}>ISBN</Text>
      <TextInput
        style={styles.input}
        value={isbn}
        onChangeText={(text) => onChange("isbn", text)}
        placeholder="978-85-359-0269-5"
        placeholderTextColor="#9ca3af"
      />

      <Text style={styles.label}>Ano de publicação</Text>
      <TextInput
        style={styles.input}
        value={anoPublicacao}
        onChangeText={(text) => onChange("anoPublicacao", text)}
        placeholder="2023"
        keyboardType="numeric"
        placeholderTextColor="#9ca3af"
      />

      <View style={styles.switchContainer}>
        <View>
          <Text style={styles.label}>Disponível para empréstimo?</Text>
          <Text style={styles.help}>
            {disponivel ? "Pode ser emprestado" : "Indisponível no momento"}
          </Text>
        </View>
        <Switch
          value={disponivel}
          onValueChange={(value) => onChange("disponivel", value)}
          trackColor={{ false: "#e5e7eb", true: "#3b82f6" }}
          thumbColor={disponivel ? "#2563eb" : "#9ca3af"}
        />
      </View>

      <TouchableOpacity onPress={onSubmit} disabled={isSaving}>
        <LinearGradient
          colors={isSaving ? ["#94a3b8", "#6b7280"] : ["#3b82f6", "#2563eb"]}
          style={styles.saveButton}
        >
          <Check size={28} weight="bold" color="white" />
          <Text style={styles.saveText}>
            {isSaving ? "Salvando..." : "Salvar Livro"}
          </Text>
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: 24, paddingTop: 20 },
  iconHeader: { alignItems: "center", marginBottom: 24 },
  label: { fontSize: 16, fontWeight: "700", color: "#1f2937", marginBottom: 8 },
  input: {
    backgroundColor: "#f8fafc",
    borderWidth: 2,
    borderColor: "#e2e8f0",
    borderRadius: 16,
    padding: 18,
    fontSize: 17,
    marginBottom: 20,
    color: "#1e293b",
  },
  switchContainer: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 32 },
  help: { fontSize: 14, color: "#64748b", marginTop: 4 },
  saveButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 18,
    borderRadius: 16,
    elevation: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
  },
  saveText: { color: "white", fontSize: 18, fontWeight: "bold", marginLeft: 12 },
});