import { View, Text, Button } from "react-native";
import { router } from "expo-router";

export default function Profile(){

  const logout = () => {
    router.replace("/login");
  }

  return(
    <View style={{flex:1,justifyContent:"center",alignItems:"center"}}>
      <Text style={{fontSize:22}}>User Profile</Text>

      <Button title="Logout" onPress={logout}/>
    </View>
  )
}