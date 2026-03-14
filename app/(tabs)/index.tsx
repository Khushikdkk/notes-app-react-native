import { View, Text, FlatList, Button } from "react-native";
import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Notes() {

  const [notes,setNotes] = useState<string[]>([]);

  const loadNotes = async () => {
    const data = await AsyncStorage.getItem("notes");
    if(data) setNotes(JSON.parse(data));
  }

  const deleteNote = async (index:number) => {
    const updated = notes.filter((_,i)=> i !== index);
    setNotes(updated);
    await AsyncStorage.setItem("notes", JSON.stringify(updated));
  }

  useEffect(()=>{
    loadNotes();
  },[]);

  return(
    <View style={{flex:1,padding:20}}>
      <FlatList
        data={notes}
        renderItem={({item,index})=>(
          <View style={{marginBottom:20}}>
            <Text>{item}</Text>
            <Button title="Delete" onPress={()=>deleteNote(index)}/>
          </View>
        )}
      />
    </View>
  )
}