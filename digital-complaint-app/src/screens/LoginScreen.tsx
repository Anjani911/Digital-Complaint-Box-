import React, { useState } from "react";
import { View } from "react-native";
import { TextInput, Button, Text } from "react-native-paper";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../App";
import AsyncStorage from "@react-native-async-storage/async-storage";
import styles from "../styles/styles";
import api from "../utils/api";

export default function LoginScreen({ navigation }: NativeStackScreenProps<RootStackParamList, "Login">) {
  const [studentId, setStudentId] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setLoading(true);
    try {
      const res = await api.login({ studentId, password });
      if (res.ok && res.token) {
        await AsyncStorage.setItem("@token", res.token);
        await AsyncStorage.setItem("@user", JSON.stringify(res.user));
        navigation.replace("Main");
      } else {
        alert(res.message || "Login failed");
      }
    } catch (err) {
      alert("Error logging in");
    }
    setLoading(false);
  };

  return (
    <View style={styles.container}>
      <Text variant="headlineMedium">Login</Text>
      <TextInput label="Student ID" value={studentId} onChangeText={setStudentId} style={styles.input} />
      <TextInput label="Password" value={password} onChangeText={setPassword} secureTextEntry style={styles.input} />
      <Button mode="contained" onPress={handleLogin} loading={loading} style={styles.button}>Login</Button>
      <Button onPress={() => navigation.replace("SignUp")} style={styles.link}>Don’t have an account? Sign Up</Button>
    </View>
  );
}