import { StyleSheet, Text, View, Image, TextInput, Button } from "react-native";
import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { onLogin, onRegister } = useAuth();

  const login = async () => {
    const result = await onLogin!(email, password)
    if(result && result.error) {
      alert(result.msg)
    }
  }
  const register = async () => {
    const result = await onRegister!(email, password)
    if(result && result.error) {
      alert(result.msg)
    } else {
      login()
    }
  }
  return (
    <View style={styles.container}>
      <Image source={require("../assets/logo.png")} style={styles.logo} />
      <View style={styles.form}>
        <TextInput testID="email-input" style={styles.input} placeholder="Email" onChangeText={(text: string) => setEmail(text)} value={email}/>
        <TextInput testID="password-input" style={styles.input} placeholder="Password" onChangeText={(text: string) => setPassword(text)} secureTextEntry value={password} />
        <Button onPress={login} title="Sign in"/>
        <Button onPress={register} title="Create Account"/>
      </View>
      <Text>Login</Text>
    </View>
  );
};

export default Login;

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    width: '100%'
  },
  logo: {
    width: '50%',
    height: '50%',
    resizeMode: 'contain'
  },
  form: {
    gap: 10,
    width: '60%'
  },
  input: {
    height: 44,
    borderWidth: 1,
    borderRadius: 4,
    padding: 10,
    backgroundColor: "#fff"
  },
});
