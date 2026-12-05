import { login } from "@/api/login";
import { useAuth } from "@/contexts/Auth";
import Icon from "@react-native-vector-icons/material-design-icons";
import { useMutation } from "@tanstack/react-query";
import { router } from "expo-router";
import { useState } from "react";
import { Alert, Button, Pressable, StyleSheet, TextInput, View } from "react-native";

export default function SignIn() {
  const { signIn } = useAuth();
  const [email, setEmail] = useState("miguelb@mail.com");
  const [password, setPassword] = useState("123456");
  const [passwordVisible, setPasswordVisible] = useState(false);

  const { mutate: mutateLogin, isPending } = useMutation({
    mutationFn: login,
  });

  const handleLogin = async () => {
    mutateLogin(
      { email, password },
      {
        onSuccess: response => {
          if ("token" in response) {
            signIn(response.token, response.user);
            router.replace("/(tabs)/home");
            return;
          }

          Alert.alert(response.message);
        },
      },
    );
  };

  return (
    <View style={styles.container}>
      <TextInput placeholder="Email" value={email} onChangeText={setEmail} style={styles.input} autoCapitalize="none" />

      <View style={styles.wrapper}>
        <TextInput
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry={!passwordVisible}
          style={styles.input}
        />
        <Pressable
          onPress={() => setPasswordVisible(_visible => !_visible)}
          style={styles.icon}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel={passwordVisible ? "Hide password" : "Show password"}
        >
          <Icon name={passwordVisible ? "eye-off" : "eye"} size={18} color="#888" />
        </Pressable>
      </View>
      <Button disabled={isPending} title={isPending ? "Iniciando sesión..." : "Iniciar sesión"} onPress={handleLogin} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 12,
    borderRadius: 6,
  },

  wrapper: {
    position: "relative",
    marginBottom: 12,
  },

  icon: {
    position: "absolute",
    right: 12,
    top: -10,
    bottom: 0,
    justifyContent: "center",
  },
});
