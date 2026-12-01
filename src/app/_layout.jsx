import { StatusBar } from "expo-status-bar";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
export default function RootLayout() {
  return (
    <SafeAreaView style={styles.container}>
{/* <FlatList data={["Hi", "Hello", "Hey"]}
 renderItem={({ item , index }) => {console.log({item, index} );
  return <View>
     <Text   style={{color: '#BDBDBD'}}>{item}</Text>
      </View>} } 
      ItemSeparatorComponent={<View style={{height: 1, backgroundColor: '#BDBDBD'}} />}
      
      /> */}
{/* 
      <Image
      style={{ width: 100, height: 100, alignSelf: 'center', marginVertical: 20 }}
      source={require('@/assets/images/icon.png')}
       /> */}

       {/* <ActivityIndicator 
       color={'#BDBDBD'}
       size={'10'}
       /> */}

      <KeyboardAvoidingView behavior="padding" >

         <ScrollView containerStyle={styles.scrollView}>
        <Text style={styles.formTitle}>Register</Text>
        <View style={styles.inputContainer} >
          <Text style={styles.label}> First Name</Text>
          <TextInput
            placeholder="First Name"
            style={styles.input}
            placeholderTextColor={'#717171'}
            onChangeText={(text) => { console.log(text) }} />
        </View>


        <View style={styles.inputContainer} >
          <Text style={styles.label}> Last  Name</Text>
          <TextInput
            placeholder="Last Name"
            style={styles.input}
            placeholderTextColor={'#717171'}
            onChangeText={(text) => { console.log(text) }} />
        </View>


        <View style={styles.inputContainer} >
          <Text style={styles.label}> Gender</Text>
          <TextInput
            placeholder="Gender"
            style={styles.input}
            placeholderTextColor={'#717171'}
            onChangeText={(text) => { console.log(text) }} />
        </View>


        <View style={styles.inputContainer} >
          <Text style={styles.label}> Phone Number</Text>
          <TextInput
            placeholder="Phone Number"
            style={styles.input}
            placeholderTextColor={'#717171'}
            onChangeText={(text) => { console.log(text) }} />
        </View>


        <View style={styles.inputContainer} >
          <Text style={styles.label}>Email</Text>
          <TextInput
            placeholder="Email"
            style={styles.input}
            placeholderTextColor={'#717171'}
            onChangeText={(text) => { console.log(text) }} />
        </View>


        <View style={styles.inputContainer} >
          <Text style={styles.label}> Password</Text>
          <TextInput
            placeholder="Password"
            style={styles.input}
            placeholderTextColor={'#717171'}
            onChangeText={(text) => { console.log(text) }} />
        </View>

        <View style={styles.inputContainer} >
          <Text style={styles.label}> Confirm Password</Text>
          <TextInput
            placeholder="Confirm Password"
            style={styles.input}
            placeholderTextColor={'#717171'}
            onChangeText={(text) => { console.log(text) }} />
        </View>


        <Pressable style={styles.button} onPress={() => { console.log("Pressed") }}>
          <Text style={styles.buttonText}>Submit</Text>
        </Pressable>
      </ScrollView>
      </KeyboardAvoidingView>
     

      <StatusBar backgrondColor="#010709" style="light" />

    </SafeAreaView>



  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#010709',
    flex: 1,
    paddingHorizontal: 20
  },
  scrollView:{
    gap: 15,
    paddingVertical: 20
  },
  formTitle: {
    color: '#BDBDBD',
    fontSize: 34,
    marginVertical: 10
  },
  label: {
    color: '#BDBDBD'

  },
  input: {
    borderRadius: 0.8,
    borderColor: '#BDBDBD',
    padding: 5,
    paddingHorizontal: 10,
    color: '#BDBDBD',
    borderWidth: 0.8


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