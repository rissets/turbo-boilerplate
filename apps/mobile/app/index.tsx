import { useState } from "react";
import { Alert, Pressable, SafeAreaView, StyleSheet, Text, TextInput, View } from "react-native";

import { authService } from "@/features/auth/services/auth.service";

export default function HomeScreen() {
  const [email, setEmail] = useState("demo@example.com");
  const [password, setPassword] = useState("StrongPass123!");
  const [status, setStatus] = useState("Ready to connect to Django API");

  async function handleLogin() {
    try {
      setStatus("Logging in...");
      const response = await authService.login({ email, password });
      setStatus(`Logged in as ${response.user.email}`);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Login failed";
      setStatus(message);
      Alert.alert("Login failed", message);
    }
  }

  async function handleRegister() {
    try {
      setStatus("Registering...");
      const response = await authService.register({
        email,
        password,
        firstName: "Mobile",
        lastName: "User",
      });
      setStatus(`Registered ${response.user.email}`);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Register failed";
      setStatus(message);
      Alert.alert("Register failed", message);
    }
  }

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.card}>
        <Text style={styles.eyebrow}>Turbo Boilerplate</Text>
        <Text style={styles.title}>Mobile client is ready</Text>
        <Text style={styles.description}>
          Expo/React Native client for iOS, Android, and mobile web. It talks to the same Django REST API as the Next.js app.
        </Text>

        <TextInput
          autoCapitalize="none"
          keyboardType="email-address"
          onChangeText={setEmail}
          placeholder="Email"
          style={styles.input}
          value={email}
        />
        <TextInput
          onChangeText={setPassword}
          placeholder="Password"
          secureTextEntry
          style={styles.input}
          value={password}
        />

        <View style={styles.actions}>
          <Pressable onPress={handleLogin} style={[styles.button, styles.primaryButton]}>
            <Text style={styles.primaryButtonText}>Login</Text>
          </Pressable>
          <Pressable onPress={handleRegister} style={[styles.button, styles.secondaryButton]}>
            <Text style={styles.secondaryButtonText}>Register</Text>
          </Pressable>
        </View>

        <Text style={styles.status}>{status}</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  actions: {
    flexDirection: "row",
    gap: 12,
    marginTop: 16,
  },
  button: {
    alignItems: "center",
    borderRadius: 999,
    flex: 1,
    paddingHorizontal: 18,
    paddingVertical: 12,
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 28,
    elevation: 4,
    padding: 24,
    shadowColor: "#111827",
    shadowOffset: { height: 10, width: 0 },
    shadowOpacity: 0.12,
    shadowRadius: 24,
  },
  description: {
    color: "#4b5563",
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 24,
  },
  eyebrow: {
    color: "#2563eb",
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 1.2,
    textTransform: "uppercase",
  },
  input: {
    backgroundColor: "#f9fafb",
    borderColor: "#e5e7eb",
    borderRadius: 16,
    borderWidth: 1,
    fontSize: 16,
    marginTop: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  primaryButton: {
    backgroundColor: "#111827",
  },
  primaryButtonText: {
    color: "#ffffff",
    fontWeight: "700",
  },
  screen: {
    backgroundColor: "#eef2ff",
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },
  secondaryButton: {
    backgroundColor: "#e0e7ff",
  },
  secondaryButtonText: {
    color: "#312e81",
    fontWeight: "700",
  },
  status: {
    color: "#374151",
    fontSize: 14,
    marginTop: 18,
  },
  title: {
    color: "#111827",
    fontSize: 34,
    fontWeight: "800",
    letterSpacing: -1,
    lineHeight: 40,
    marginBottom: 12,
    marginTop: 8,
  },
});
