import React, { useState, useEffect } from "react";
import { View } from "react-native";
import { Text, Button, TextInput } from "react-native-paper";
import { Picker } from "@react-native-picker/picker";
import AsyncStorage from "@react-native-async-storage/async-storage";
import styles from "../utils/styles";
import api from "../utils/api";

const complaintTypes = ["Examination", "Management", "Curricular Activity", "Faculty", "Hostel", "Miscellaneous"];

export default function ComplaintScreen() {
  const [selectedType, setSelectedType] = useState(complaintTypes[0]);
  const [description, setDescription] = useState("");
  const [complaintsThisMonth, setComplaintsThisMonth] = useState(0);

  useEffect(() => {
    const fetchComplaints = async () => {
      const res = await api.fetchComplaints();
      if (res.ok && res.complaints) {
        const month = new Date().getMonth();
        const filtered = res.complaints.filter((c: any) => new Date(c.date).getMonth() === month);
        setComplaintsThisMonth(filtered.length);
      }
    };
    fetchComplaints();
  }, []);

  const handleSubmit = async () => {
    if (complaintsThisMonth >= 4) {
      alert("You can only submit 4 complaints per month.");
      return;
    }
    const res = await api.submitComplaint({ type: selectedType, description });
    if (res.ok) {
      alert("Complaint submitted successfully");
      setDescription("");
      setComplaintsThisMonth(complaintsThisMonth + 1);
    } else {
      alert("Failed to submit complaint");
    }
  };

  return (
    <View style={styles.container}>
      <Text variant="titleLarge">Submit Complaint</Text>
      <Picker selectedValue={selectedType} onValueChange={(itemValue) => setSelectedType(itemValue)}>
        {complaintTypes.map((type) => <Picker.Item key={type} label={type} value={type} />)}
      </Picker>
      <TextInput label="Complaint" value={description} onChangeText={setDescription} multiline numberOfLines={4} style={styles.input} />
      <Button mode="contained" onPress={handleSubmit} style={styles.button}>Submit</Button>
      <Text variant="bodyMedium">This month: {complaintsThisMonth}/4 complaints used</Text>
    </View>
  );
}