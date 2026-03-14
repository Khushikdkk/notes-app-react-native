import { View, TextInput, Button } from "react-native";
import { useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function CreateNote(){

  const [note,setNote] = useState("");

  const saveNote = async () => {

    const existing = await AsyncStorage.getItem("notes");

    let notes = existing ? JSON.parse(existing) : [];

    notes.push(note);

    await AsyncStorage.setItem("notes",JSON.stringify(notes));

    setNote("");
  }

  return(
    <View style={{flex:1,padding:20}}>
      <TextInput
        placeholder="Write note"
        value={note}
        onChangeText={setNote}
        style={{borderWidth:1,padding:10,marginBottom:20}}
      />

      <Button title="Save Note" onPress={saveNote}/>
    </View>
  )
}