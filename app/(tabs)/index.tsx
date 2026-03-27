import { useState } from "react";
import { StyleSheet, Text, View, TouchableOpacity, TextInput } from "react-native";


import { Formik } from "formik";
import { ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import BouncyCheckbox from "react-native-bouncy-checkbox";
import * as Yup from "yup";
import * as Clipboard from 'expo-clipboard';

const PasswordSchema = Yup.object().shape({
  passwordLength:Yup.number()
  .min(4, 'Minimum of 4 charecter')
  .max(16, 'Maximum of 16 charecter')
  .required('Length is required')
})


export default function HomeScreen() {

  const [password, setPassword]=useState('')
  const [isPasswordGenerated, setIsPasswordGenerated]=useState(false)

  const [lowercase, setLowercase]=useState(true)
  const [uppercase, setUppercase]=useState(false)
  const [numbers, setNumbers]=useState(false)
  const [symbols, setSymbols]=useState(false)

  const generatePasswordString=(passwordLength: number)=>{
    let characterList = '';
    const upperCaseChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lowerCaseChars = 'abcdefghijklmnopqrstuvwxyz';
    const digitChars = '0123456789';
    const specialChars = '!@#$%^&*()_+';

    if(uppercase){
      characterList += upperCaseChars
    }
    if(lowercase){
      characterList += lowerCaseChars
    }
    if(numbers){
      characterList += digitChars
    }
    if(symbols){
      characterList += specialChars
    }

    if (characterList.length === 0) {
    alert("Select at least one option!");
    return;
    }

    if (passwordLength <= 0) {
    alert("Enter valid length");
    return;
    }

    const password = createPassword(characterList, passwordLength)
    setPassword(password)
    setIsPasswordGenerated(true)
  }

  const createPassword=(characters: string, passwordLength: number)=>{
    let result = '';
    for (let i = 0; i < passwordLength; i++) {
      const characterIndex = Math.floor(Math.random()*characters.length)
      result += characters.charAt(characterIndex)
    }
    return result
  }

  const resetPasswordState = () => {
    setPassword('')
    setIsPasswordGenerated(false)
    setLowercase(true)
    setUppercase(false)
    setNumbers(false)
    setSymbols(false)
  }

  const copyToClipboard = async () => {
    await Clipboard.setStringAsync(password);
    alert("Password copied! ✅");
  };


  return (
    <ScrollView keyboardShouldPersistTaps="handled">
      <SafeAreaView style={styles.container}>
        <View style={styles.formContainer}>
            <Text style={styles.title}>Password Generator</Text>
            <Formik
       initialValues={{ passwordLength: '' }}
       validationSchema={PasswordSchema}
       onSubmit={values => {
         console.log(values);
         generatePasswordString(Number(values.passwordLength))
       }}
       
     >
       {({
         values,
         errors,
         touched,
         isValid,
         handleChange,
         handleBlur,
         handleSubmit,
         handleReset,
         /* and other goodies */
       }) => (
         <>
         <View style={styles.inputWrapper}>
          <View style={styles.inputCoulmn}>
            <Text style={styles.heading}>Password Length</Text>
            {touched.passwordLength && errors.passwordLength && (
              <Text style={styles.errorText}>{errors.passwordLength}</Text>
            )}
            
          </View>
          <TextInput
            style={styles.inputStyle}
            value={values.passwordLength}
            onChangeText={handleChange('passwordLength')}
            placeholder="EX. 8"
            keyboardType="numeric"

            />
         </View>
         <View style={styles.inputWrapper}>
          <Text style={styles.heading}>Include Lowercase</Text>
          <BouncyCheckbox
            useBuiltInState={false}
            isChecked={lowercase}
            onPress={()=> setLowercase(!lowercase) }
            fillColor="green"

          />
         </View>
         <View style={styles.inputWrapper}>
          <Text style={styles.heading}>Include Uppercase</Text>
          <BouncyCheckbox
            useBuiltInState={false}
            isChecked={uppercase}
            onPress={()=> setUppercase(!uppercase) }
            fillColor="green"

          />
         </View>
         <View style={styles.inputWrapper}>
          <Text style={styles.heading}>Include Numbers</Text>
          <BouncyCheckbox
            useBuiltInState={false}
            isChecked={numbers}
            onPress={()=> setNumbers(!numbers) }
            fillColor="green"

          />
         </View>
         <View style={styles.inputWrapper}>
          <Text style={styles.heading}>Include Symbols</Text>
          <BouncyCheckbox
            useBuiltInState={false}
            isChecked={symbols}
            onPress={()=> setSymbols(!symbols) }
            fillColor="green"

          />
         </View>

         <View style={styles.formActions}>
          <TouchableOpacity
            disabled={!isValid}
            style={styles.primaryBtn}
            onPress={() => handleSubmit()}
          >
            <Text style={styles.primaryBtnText}>Generate Password</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.secondaryBtn}
            onPress={() => {
              handleReset()
              resetPasswordState()
            }}
          >
            <Text style={styles.secondaryBtnText}>Reset</Text>
          </TouchableOpacity>
         </View>
         </>
       )}
            </Formik>
        </View>
        {isPasswordGenerated ? (
          <View style={[styles.card, styles.cardElevated]}>
            <Text style={styles.subTitle}>Result:</Text>
            <Text style={styles.discription}>Tap button to copy</Text>
            <Text selectable style={styles.generatedPassword}>{password}</Text>
            <TouchableOpacity style={styles.copyBtn} onPress={copyToClipboard}>
              <Text style={styles.copyBtnText}>Copy 📋</Text>
            </TouchableOpacity>
          </View>
        ) : null}

      </SafeAreaView>
    </ScrollView>
    
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a",
    padding: 16,
  },

  formContainer: {
    backgroundColor: "#1e293b",
    padding: 20,
    borderRadius: 16,
    width: "100%",
    marginTop: 20,
  },

  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#f8fafc",
    textAlign: "center",
    marginBottom: 20,
  },

  inputWrapper: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
    paddingVertical: 8,
  },

  inputCoulmn: {
    flex: 1,
  },

  heading: {
    fontSize: 16,
    color: "#e2e8f0",
    fontWeight: "600",
  },

  inputStyle: {
    borderWidth: 1,
    borderColor: "#334155",
    borderRadius: 10,
    padding: 10,
    color: "#fff",
    backgroundColor: "#020617",
    width: 80,
    textAlign: "center",
  },

  errorText: {
    color: "#ef4444",
    fontSize: 12,
    marginTop: 4,
  },

  formActions: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
  },

  primaryBtn: {
    backgroundColor: "#22c55e",
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderRadius: 10,
    flex: 1,
    marginRight: 10,
  },

  primaryBtnText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },

  secondaryBtn: {
    backgroundColor: "#ef4444",
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderRadius: 10,
    flex: 1,
  },

  secondaryBtnText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },

  card: {
    backgroundColor: "#1e293b",
    padding: 20,
    borderRadius: 16,
    marginTop: 20,
    width: "100%",
  },

  cardElevated: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 6,
  },

  subTitle: {
    fontSize: 18,
    color: "#38bdf8",
    marginBottom: 5,
  },

  discription: {
    fontSize: 12,
    color: "#94a3b8",
    marginBottom: 10,
  },

  generatedPassword: {
    fontSize: 20,
    color: "#facc15",
    fontWeight: "bold",
    letterSpacing: 1,
  },
  copyBtn: {
  marginTop: 15,
  backgroundColor: "#38bdf8",
  padding: 10,
  borderRadius: 10,
  },

copyBtnText: {
  textAlign: "center",
  color: "#fff",
  fontWeight: "bold",
},
});