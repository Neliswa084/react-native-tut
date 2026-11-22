import { StatusBar } from "expo-status-bar";
import { Button, Text , Pressable , StyleSheet} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
export default function RootLayout() {
  return (
  <SafeAreaView style={styles.container}>
 <Text>Hi There</Text>
 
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