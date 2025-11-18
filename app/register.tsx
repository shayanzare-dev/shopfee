import React, { useState } from "react";
import { router } from "expo-router";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  SafeAreaView,
} from "react-native";

const RegisterScreen = () => {
  const [name, setName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");

  // چک کردن که آیا هر دو فیلد پر شدن
  const isFormValid = name.trim() !== "" && phoneNumber.trim() !== "";

  const handleRegister = () => {
    // اینجا لاجیک ثبت‌نام رو اضافه کنید
    console.log("Name:", name);
    console.log("Phone:", phoneNumber);
  };

  const handleLogin = () => {
    router.push("/login");
    console.log("");
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.formContainer}>
        <Image
          source={require("../assets/images/register/logo.png")}
          style={styles.logo}
        />
        {/* Name Input */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Name</Text>
          <TextInput
            style={styles.input}
            placeholder="Input your name"
            placeholderTextColor="#8A8A8A"
            value={name}
            onChangeText={setName}
          />
        </View>

        {/* Phone Number Input */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>No. Handphone</Text>
          <TextInput
            style={styles.input}
            placeholder="Input your No. Handphone"
            placeholderTextColor="#8A8A8A"
            value={phoneNumber}
            onChangeText={setPhoneNumber}
            keyboardType="phone-pad"
          />
        </View>

        {/* Terms Text */}
        <Text style={styles.termsText}>
          By tapping "Register" you agree to our{" "}
          <Text style={styles.linkText}>Terms of Use</Text> and{" "}
          <Text style={styles.linkText}>Privacy Policy</Text>
        </Text>

        {/* Register Button */}
        <TouchableOpacity
          style={[
            styles.registerButton,
            { backgroundColor: isFormValid ? "#5D4037" : "#CACACA" },
          ]}
          onPress={handleRegister}
          disabled={!isFormValid}
        >
          <Text style={styles.registerButtonText}>Register</Text>
        </TouchableOpacity>

        {/* Login Link */}
        <TouchableOpacity onPress={handleLogin} style={styles.loginContainer}>
          <Text style={styles.loginText}>
            Have an account? <Text style={styles.loginLink}>Login</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF0F0",
  },
  logo: {
    alignSelf: "center",
    marginTop: 160,
    marginBottom: 40,
    resizeMode: "contain",
  },
  formContainer: {
    flex: 1,
    paddingHorizontal: 30,
    paddingTop: 60,
  },
  inputContainer: {
    marginBottom: 25,
  },
  label: {
    fontSize: 14,
    color: "#3C3C3C",
    marginBottom: 8,
    fontWeight: "500",
  },
  input: {
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 15,
    fontSize: 14,
    borderWidth: 1,
    borderColor: "#8A8A8A",
  },
  termsText: {
    fontSize: 12,
    color: "#8A8A8A",
    textAlign: "center",
    marginTop: 10,
    marginBottom: 25,
    lineHeight: 18,
  },
  linkText: {
    color: "#032172",
    fontWeight: "600",
  },
  registerButton: {
    // backgroundColor حذف شد چون الان داینامیک هست
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: "center",
    marginBottom: 30,
  },
  registerButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  loginContainer: {
    alignItems: "center",
    marginTop: "auto",
    marginBottom: 40,
  },
  loginText: {
    fontSize: 14,
    color: "#5D4037",
  },
  loginLink: {
    color: "#555555",
    fontWeight: "600",
  },
});

export default RegisterScreen;
