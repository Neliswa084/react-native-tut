import { StatusBar } from "expo-status-bar";
import { Pressable, StyleSheet, Text, TextInput } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
export default function RootLayout() {
  return (
  <SafeAreaView style={styles.container}>
 <Text>Hi There</Text>
 <Text style={styles.label}> Full Name</Text>
 <TextInput placeholder="Full Name" style={styles.input} placeholderTextColor={'#717171'}/>
 
 <Pressable style={styles.button}  onPress={() => {console.log("Pressed")}}>
  <Text style={styles.buttonText}>Submit</Text>
 </Pressable>
 <StatusBar backgrondColor="#010709" style="light" />

  </SafeAreaView>
 
     
  
    );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#010709',
    flex:1,
    paddingHorizontal:20
  },
  label :{
    color:'#BDBDBD'

  },
  input:{
    borderRadius:0.8,
    borderColor: '#BDBDBD',
    padding:5,
    paddingHorizontal: 10,
    color: '#BDBDBD',
    borderWidth:0.8


  },
  button: {
    backgroundColor: '#306A68',
    padding: 15,
    marginTop: 20,
    borderRadius: 5,
    
  },
  buttonText: {
 color: 'white',
 textAlign: 'center',
 textTransform: 'uppercase'
  },

})