import React, { useEffect, useState } from "react";
import { View, FlatList } from "react-native";
import { Avatar, Text, Button, List } from "react-native-paper";
import AsyncStorage from "@react-native-async-storage/async-storage";
import styles from "../styles/styles";
import api from "../utils/api";

export default function ProfileScreen({ navigation }: any) {
  const [user, setUser] = useState<any>(null);
  const [complaints, setComplaints] = useState<any[]>([]);

  useEffect(() => {
    const fetchUser = async () => {
      const stored = await AsyncStorage.getItem("@user");
      if (stored) setUser(JSON.parse(stored));
      const res = await api.getMyComplaints();
      if (res.ok && res.complaints) setComplaints(res.complaints);
    };
    fetchUser();
  }, []);

  const logout = async () => {
    await AsyncStorage.clear();
    navigation.replace("Login");
  };

  if (!user) return null;

  return (
    <View style={styles.container}>
      <View style={styles.rowBetween}>
        <Avatar.Text label={user.fullName ? user.fullName[0] : "U"} size={50} />
        <Button onPress={logout}>Logout</Button>
      </View>
      <Text>{user.fullName}</Text>
      <Text>{user.semester}</Text>
      <Text>{user.collegeEmail}</Text>
      <FlatList
        data={complaints}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <List.Item title={item.type} description={`${item.date} - ${item.seen ? "Seen" : "Unseen"}`} />
        )}
      />
    </View>
  );
}