import { login } from "@/api/login";
import { useAuth } from "@/contexts/Auth";
import { useMutation } from "@tanstack/react-query";
import { router } from "expo-router";
import { useState } from "react";
import { Alert, Button, StyleSheet, TextInput, View } from "react-native";

export default function SignIn() {
  const { signIn } = useAuth();
  const [username, setUsername] = useState("test01");
  const [password, setPassword] = useState("123456");
  const [loading] = useState(false);

  const {
    mutate: mutateLogin,
    isPending,
    isError,
  } = useMutation({
    mutationFn: login,
  });

  console.log({ isPending, isError });

  const handleLogin = async () => {
    mutateLogin(
      { username, password },
      {
        onSuccess: response => {
          console.log("at mutation onSuccess", response);
          if ("token" in response) {
            signIn(response.token, response.user);
            router.replace("/");
            return;
          }

          Alert.alert(response.message);
        },
      },
    );
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Username"
        value={username}
        onChangeText={setUsername}
        style={styles.input}
        autoCapitalize="none"
      />
      <TextInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={styles.input}
      />
      <Button title={loading ? "Logging in..." : "Sign In"} onPress={handleLogin} disabled={loading} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20 },
  input: { borderWidth: 1, borderColor: "#ccc", padding: 10, marginBottom: 12, borderRadius: 6 },
});
