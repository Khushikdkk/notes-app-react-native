import { View, Text, TextInput, Button, StyleSheet } from "react-native";
import { useState } from "react";
import { router } from "expo-router";

export default function Signup() {

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const handleSignup = () => {
    router.replace("/login");
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Signup</Text>

      <TextInput
        placeholder="Email"
        style={styles.input}
        onChangeText={setEmail}
      />

      <TextInput
        placeholder="Password"
        style={styles.input}
        secureTextEntry
        onChangeText={setPassword}
      />

      <Button title="Signup" onPress={handleSignup}/>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{flex:1,justifyContent:"center",padding:20},
  title:{fontSize:28,marginBottom:20},
  input:{borderWidth:1,marginBottom:15,padding:10}
});