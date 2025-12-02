// app/(tabs)/sobre.tsx
import { LinearGradient } from "expo-linear-gradient";
import { BookOpenTextIcon, BracketsCurlyIcon, CodeIcon, CubeIcon, DatabaseIcon, DeviceMobileCameraIcon, LeafIcon, UserIcon } from "phosphor-react-native";
import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SobreScreen() {
  return (
    <ScrollView style={{ flex: 1 }}>
    <LinearGradient colors={["#3b82f6", "#1e40af", "#1e293b"]} style={styles.gradient}>
      <SafeAreaView style={styles.container}>
        <View style={styles.content}>

          {/* Ícone principal */}
          <View style={styles.iconContainer}>
            <BookOpenTextIcon size={80} color="white" weight="duotone" />
          </View>

          {/* Título */}
          <Text style={styles.title}>Biblioteca Mobile</Text>
          <Text style={styles.version}>versão 1.0.0 • 2025</Text>

          {/* Descrição principal */}
          <Text style={styles.description}>
            Um aplicativo criado para fins didáticos para gerenciamento de biblioteca pessoal, desenvolvido com React Native e Expo no frontend, e Node.js com Express e TypeORM no backend.
          </Text>

          {/* Tecnologias */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Tecnologias Utilizadas</Text>

            <View style={styles.techGrid}>
              <View style={styles.techItem}>
                <CodeIcon size={28} color="#fff" weight="bold" />
                <Text style={styles.techText}>TypeScript</Text>
              </View>
              <View style={styles.techItem}>
                <DeviceMobileCameraIcon size={28} color="#fff" weight="bold" />
                <Text style={styles.techText}>React Native + Expo</Text>
              </View>
              <View style={styles.techItem}>
                <LeafIcon size={28} color="#fff" weight="bold" />
                <Text style={styles.techText}>Node.js</Text>
              </View>
              <View style={styles.techItem}>
                <CubeIcon size={28} color="#fff" weight="bold" />
                <Text style={styles.techText}>Express.js</Text>
              </View>
                          <View style={styles.techItem}>
                <BracketsCurlyIcon size={28} color="#fff" weight="bold" />
                <Text style={styles.techText}>TypeORM</Text>
              </View>
                          <View style={styles.techItem}>
                <DatabaseIcon size={28} color="#fff" weight="bold" />
                <Text style={styles.techText}>Supabase (PostgreSQL)</Text>
              </View>
              
                            
              
            </View>
          </View>

          {/* Sobre o projeto */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Projeto Acadêmico</Text>
            <Text style={styles.projectText}>
              Este aplicativo foi desenvolvido como trabalho das disciplinas:
            </Text>
            <View style={styles.courseItem}>
              <Text style={styles.courseTitle}>• Coding Mobile</Text>
              <Text style={styles.prof}>Prof. Geraldo Júnior</Text>
            </View>
            <View style={styles.courseItem}>
              <Text style={styles.courseTitle}>• Arquitetura e Desenvolvimento Backend</Text>
              <Text style={styles.prof}>Prof. Danilo Farias</Text>
            </View>
          </View>

          {/* Instituição */}
          <View style={styles.institution}>
            <Text style={styles.institutionTitle}>Faculdade Senac Pernambuco</Text>
            <Text style={styles.course}>Análise e Desenvolvimento de Sistemas</Text>
            <Text style={styles.year}>2025</Text>
          </View>

          {/* Autor */}
          <View style={styles.authorCard}>
            <View style={styles.authorInfo}>
              <UserIcon size={32} color="#3b82f6" weight="bold" />
              <View style={{ marginLeft: 12 }}>
                <Text style={styles.authorName}>Renato Delgado</Text>
                <Text style={styles.authorRole}>Desenvolvedor Full Stack</Text>
              </View>
            </View>
            <Text style={styles.madeWith}>
              Feito com muita paciência e café
            </Text>
          </View>

          {/* Rodapé */}
          <Text style={styles.footer}>
            Obrigado aos professores e colegas pelo aprendizado e apoio!
          </Text>

        </View>
      </SafeAreaView>
      </LinearGradient>
      </ScrollView>
    
  );
}

const styles = StyleSheet.create({
  gradient: { flex: 1 },
  container: { flex: 1 },
  content: {
    flex: 1,
    padding: 24,
    justifyContent: "center",
  },
  iconContainer: {
    alignItems: "center",
    marginBottom: 20,
  },
  title: {
    fontSize: 36,
    fontWeight: "900",
    color: "white",
    textAlign: "center",
    letterSpacing: 0.5,
  },
  version: {
    fontSize: 16,
    color: "#dbeafe",
    textAlign: "center",
    marginBottom: 24,
    opacity: 0.9,
  },
  description: {
    fontSize: 17,
    color: "#e0e7ff",
    textAlign: "center",
    lineHeight: 26,
    marginBottom: 32,
    paddingHorizontal: 10,
  },
  section: {
    backgroundColor: "rgba(255,255,255,0.15)",
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    backdropFilter: "blur(10px)",
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "white",
    marginBottom: 16,
    textAlign: "center",
  },
  techGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 16,
  },
  techItem: {
    alignItems: "center",
    width: 100,
  },
  techText: {
    color: "white",
    fontSize: 14,
    marginTop: 8,
    fontWeight: "600",
    textAlign: "center",
  },
  projectText: {
    color: "#e0e7ff",
    fontSize: 16,
    textAlign: "center",
    lineHeight: 24,
    marginBottom: 12,
  },
  courseItem: {
    marginTop: 8,
  },
  courseTitle: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
  prof: {
    color: "#bfdbfe",
    fontSize: 14,
    marginTop: 2,
  },
  institution: {
    alignItems: "center",
    marginVertical: 24,
  },
  institutionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "white",
  },
  course: {
    fontSize: 15,
    color: "#bfdbfe",
    marginTop: 4,
  },
  year: {
    fontSize: 14,
    color: "#94a3b8",
    marginTop: 4,
  },
  authorCard: {
    backgroundColor: "rgba(255,255,255,0.2)",
    borderRadius: 20,
    padding: 20,
    alignItems: "center",
    marginTop: 10,
  },
  authorInfo: {
    flexDirection: "row",
    alignItems: "center",
  },
  authorName: {
    fontSize: 22,
    fontWeight: "bold",
    color: "white",
  },
  authorRole: {
    fontSize: 14,
    color: "#bfdbfe",
  },
  madeWith: {
    marginTop: 12,
    fontSize: 16,
    color: "#e0e7ff",
  },
  footer: {
    marginTop: 32,
    fontSize: 15,
    color: "#94a3b8",
    textAlign: "center",
    fontStyle: "italic",
  },
});