import { ScrollView, StyleSheet, Text, View } from "react-native";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { API_URL } from "../context/AuthContext";

const Home = () => {
  const [users, setUsers] = useState<any[]>([]);

  useEffect(() => {
    const loadUser = async () => {
      try {
        const result = await axios.get(`${API_URL}/users`);
        setUsers(result.data);
      } catch (e: any) {
        alert(e.message);
      }
    };
    loadUser();
  }, []);

  return (
    <ScrollView>
      {users.map((user) => (
        <View key={user.id}>
          <Text>{user._id}</Text>
        </View>
      ))}
    </ScrollView>
  );
};

export default Home;
