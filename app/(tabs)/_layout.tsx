import { Tabs, useRouter } from "expo-router";
import { HouseIcon, InfoIcon, PlusCircleIcon } from "phosphor-react-native";
import { useColorScheme } from "react-native";

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const router = useRouter();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#3b82f6",
        tabBarInactiveTintColor: isDark ? "#9ca3af" : "#6b7280",
        tabBarStyle: {
          backgroundColor: isDark ? "#111827" : "#ffffff",
          borderTopWidth: 1,
          borderTopColor: isDark ? "#374151" : "#e5e7eb",
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Livros",
          tabBarIcon: ({ focused }) => (
            <HouseIcon size={28} weight={focused ? "fill" : "regular"} color={focused ? "#3b82f6" : "#94a3b8"} />
          ),
        }}
      />

      <Tabs.Screen
        name="add"
        options={{
          title: "Adicionar",
          href: null, // remove da navegação
          tabBarIcon: ({ focused }) => (
            <PlusCircleIcon size={36} weight="fill" color={focused ? "#3b82f6" : "#94a3b8"} />
          ),
        }}
        listeners={{
          tabPress: (e) => {
            e.preventDefault();
            router.push("/add");
          },
        }}
      />

      <Tabs.Screen
        name="sobre"
        options={{
          title: "Sobre",
          tabBarIcon: ({ focused }) => (
            <InfoIcon size={28} weight={focused ? "fill" : "regular"} color={focused ? "#3b82f6" : "#94a3b8"} />
          ),
        }}
      />
    </Tabs>
  );
}