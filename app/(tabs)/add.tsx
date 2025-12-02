import { LinearGradient } from "expo-linear-gradient";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { ArrowLeftIcon, BookBookmarkIcon } from "phosphor-react-native";
import { useEffect, useState } from "react";
import { Alert, Keyboard, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, TouchableWithoutFeedback, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { api } from "../../api/cliente";
import LivroForm from "../../components/LivroForm";

export default function AddEditScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const router = useRouter();

  const [formData, setFormData] = useState({
    titulo: "",
    autor: "",
    isbn: "",
    anoPublicacao: "",
    disponivel: true,
  });
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (id) {
      api.getLivros().then(todos => {
        const livro = todos.find(l => l.id === Number(id));
        if (livro) {
          setFormData({
            titulo: livro.titulo,
            autor: livro.autor,
            isbn: livro.isbn,
            anoPublicacao: livro.anoPublicacao.toString(),
            disponivel: livro.disponivel,
          });
        }
      });
    } else {
      setFormData({
        titulo: "",
        autor: "",
        isbn: "",
        anoPublicacao: "",
        disponivel: true,
      });
    }
  }, [id]);

  const handleChange = (campo: string, valor: any) => {
    setFormData(prev => ({ ...prev, [campo]: valor }));
  };

  const salvar = async () => {
    if (isSaving) return;
    setIsSaving(true);

    const dados = {
      ...formData,
      anoPublicacao: parseInt(formData.anoPublicacao) || new Date().getFullYear(),
    };

    try {
      if (id) {
        await api.updateLivro(Number(id), dados);
        Alert.alert("Sucesso", "Livro atualizado com sucesso!", [
          { text: "OK", onPress: () => router.back() }
        ]);
      } else {
        await api.createLivro(dados);
        Alert.alert("Sucesso!", "Livro cadastrado com sucesso!", [
          {
            text: "OK",
            onPress: () => {
              setFormData({
                titulo: "",
                autor: "",
                isbn: "",
                anoPublicacao: "",
                disponivel: true,
              });
              router.back();
            }
          }
        ]);
      }
    } catch (error: any) {
      Alert.alert("Erro", error.message || "Não foi possível salvar o livro.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <>
      <Stack.Screen
        options={{
          presentation: "modal",
          headerShown: true,
          headerTitle: "",
          headerLeft: () => (
            <TouchableOpacity
              onPress={() => router.back()}
              style={styles.headerLeft}
            >
              <ArrowLeftIcon size={28} color="#3b82f6" weight="bold" />
              <Text style={styles.headerText}>Voltar</Text>
            </TouchableOpacity>
          ),
          headerRight: () => (
            <View style={{ width: 60 }} />
          ),
          headerStyle: { backgroundColor: "#ffffff" },
          headerShadowVisible: true,
          headerTintColor: "#3b82f6",
        }}
      />

      <LinearGradient colors={["#3b82f6", "#1e40af"]} style={{ flex: 1 }}>
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          keyboardVerticalOffset={Platform.OS === "ios" ? 90 : 0}
        >
          <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <ScrollView
              contentContainerStyle={{ flexGrow: 1 }}
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}
            >
              <SafeAreaView style={styles.container}>
                <View style={styles.card}>
                  <View style={styles.cardHeader}>
                    <View>
                      <Text style={styles.cardTitle}>
                        {id ? "Editar Livro" : "Novo Livro"}
                      </Text>
                      <Text style={styles.cardSubtitle}>
                        {id ? "Atualize as informações" : "Adicione um novo livro à sua biblioteca"}
                      </Text>
                    </View>
                    <BookBookmarkIcon size={48} color="#3b82f6" weight="duotone" />
                  </View>

                  <LivroForm
                    {...formData}
                    onChange={handleChange}
                    onSubmit={salvar}
                    isSaving={isSaving}
                  />
                </View>
              </SafeAreaView>
            </ScrollView>
          </TouchableWithoutFeedback>
        </KeyboardAvoidingView>
      </LinearGradient>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 20,
  },
  card: {
    backgroundColor: "white",
    marginHorizontal: 20,
    marginBottom: 40,
    borderRadius: 28,
    padding: 24,
    elevation: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 25,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 32,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#e2e8f0",
  },
  cardTitle: {
    fontSize: 28,
    fontWeight: "800",
    color: "#1e293b",
  },
  cardSubtitle: {
    fontSize: 15,
    color: "#64748b",
    marginTop: 6,
    lineHeight: 20,
  },
  headerLeft: {
    marginLeft: 16,
    flexDirection: "row",
    alignItems: "center",
  },
  headerText: {
    marginLeft: 8,
    fontSize: 18,
    color: "#3b82f6",
    fontWeight: "600",
  },
});