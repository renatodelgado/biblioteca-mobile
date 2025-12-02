import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { Stack } from "expo-router";
import { useColorScheme } from "react-native";

export default function RootLayout() {
  const colorScheme = useColorScheme(); // "light" ou "dark"

  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        
        <Stack.Screen
          name="add"
          options={{
            title: "Novo Livro",
            presentation: "modal",         
            headerTitleAlign: "center",
            headerTintColor: "#3b82f6",
            headerStyle: { backgroundColor: "#f9fafb" },
          }}
        />
      </Stack>
    </ThemeProvider>
  );
}