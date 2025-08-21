import React, { useState } from "react";
import { View } from "react-native";
import { TextInput, Button, Text } from "react-native-paper";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../App";
import styles from "../styles/styles";
import api from "../utils/api";

export default function SignUpScreen({ navigation }: NativeStackScreenProps<RootStackParamList, "SignUp">) {
  const [studentId, setStudentId] = useState("");
  const [fullName, setFullName] = useState("");
  const [semester, setSemester] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [collegeEmail, setCollegeEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup = async () => {
    setLoading(true);
    try {
      const res = await api.signup({ studentId, fullName, semester, phoneNumber, collegeEmail, password });
      if (res.ok) {
        navigation.replace("Login");
      } else {
        alert(res.message || "Signup failed");
      }
    } catch (err) {
      alert("Error signing up");
    }
    setLoading(false);
  };

  return (
    <View style={styles.container}>
      <Text variant="headlineMedium">Create Account</Text>
      <TextInput label="Student ID" value={studentId} onChangeText={setStudentId} style={styles.input} />
      <TextInput label="Full Name" value={fullName} onChangeText={setFullName} style={styles.input} />
      <TextInput label="Semester" value={semester} onChangeText={setSemester} style={styles.input} />
      <TextInput label="Phone Number" value={phoneNumber} onChangeText={setPhoneNumber} style={styles.input} keyboardType="phone-pad" />
      <TextInput label="College Email" value={collegeEmail} onChangeText={setCollegeEmail} style={styles.input} />
      <TextInput label="Password" value={password} onChangeText={setPassword} style={styles.input} secureTextEntry />
      <Button mode="contained" onPress={handleSignup} loading={loading} style={styles.button}>Sign Up</Button>
      <Button onPress={() => navigation.replace("Login")} style={styles.link}>Already have an account? Log In</Button>
    </View>
  );
}