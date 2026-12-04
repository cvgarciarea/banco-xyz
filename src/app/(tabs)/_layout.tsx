import Icon from "@react-native-vector-icons/material-design-icons";
import { Tabs } from "expo-router";

export default function AppLayout() {
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: "blue" }}>
      <Tabs.Screen
        name="home"
        options={{
          title: "Inicio",
          tabBarIcon: ({ color, size }) => <Icon name="home" color={color} size={size} />,
        }}
      />

      <Tabs.Screen
        name="my-transfers"
        options={{
          title: "Transferencias",
          tabBarIcon: ({ color, size }) => <Icon name="bank-transfer" color={color} size={size} />,
        }}
      />
    </Tabs>
  );
}
