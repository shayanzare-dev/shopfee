import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  SafeAreaView,
} from "react-native";

// اضافه کردن type برای navigation
interface PinScreenProps {
  navigation: any; // یا می‌تونید از NavigationProp استفاده کنید
}

const PinScreen = ({ navigation }: PinScreenProps) => {
  const [pin, setPin] = useState("");
  const PIN_LENGTH = 6;

  // چک کردن که آیا PIN کامل شده
  const isPinComplete = pin.length === PIN_LENGTH;

  // اضافه کردن type برای number
  const handleNumberPress = (number: string | number) => {
    if (pin.length < PIN_LENGTH) {
      setPin(pin + number);
    }
  };

  const handleDelete = () => {
    setPin(pin.slice(0, -1));
  };

  const handleConfirm = () => {
    if (isPinComplete) {
      console.log("PIN entered:", pin);
      // اینجا لاجیک تایید PIN
    }
  };

  const handleForgotPin = () => {
    console.log("Forgot PIN");
  };

  const handleChangePin = () => {
    console.log("Change PIN");
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Input your PIN</Text>
      </View>

      {/* Illustration */}
      <Image
        source={require("../assets/images/pin.png")}
        style={styles.illustration}
      />

      {/* Description Text */}
      <Text style={styles.description}>
        Enter 6-digit PIN for secure account access
      </Text>

      {/* PIN Dots */}
      <View style={styles.pinContainer}>
        {[...Array(PIN_LENGTH)].map((_, index) => (
          <View
            key={index}
            style={[
              styles.pinDot,
              index < pin.length && styles.pinDotFilled,
            ]}
          />
        ))}
      </View>

      {/* Forgot & Change PIN Links */}
      <View style={styles.linksContainer}>
        <TouchableOpacity onPress={handleForgotPin}>
          <Text style={styles.linkText}>Forgot PIN?</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={handleChangePin}>
          <Text style={styles.linkTextBlue}>Change PIN</Text>
        </TouchableOpacity>
      </View>

      {/* Confirm Button */}
      <TouchableOpacity
        style={[
          styles.confirmButton,
          { backgroundColor: isPinComplete ? "#5D4037" : "#CACACA" },
        ]}
        onPress={handleConfirm}
        disabled={!isPinComplete}
      >
        <Text style={styles.confirmButtonText}>Confirm</Text>
      </TouchableOpacity>

      {/* Number Pad */}
      <View style={styles.numberPad}>
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, "", 0, "⌫"].map((item, index) => (
          <TouchableOpacity
            key={index}
            style={styles.numberButton}
            onPress={() => {
              if (item === "⌫") handleDelete();
              else if (item !== "") handleNumberPress(item.toString());
            }}
            disabled={item === ""}
          >
            <Text style={styles.numberButtonText}>
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF0F0",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 20,
  },
  backButton: {
    padding: 5,
  },
  backIcon: {
    fontSize: 24,
    color: "#3C3C3C",
  },
  headerTitle: {
    fontSize: 16,
    color: "#3C3C3C",
    fontWeight: "500",
    marginLeft: 15,
  },
  illustration: {
    width: 200,
    height: 200,
    alignSelf: "center",
    marginTop: 20,
    marginBottom: 30,
    resizeMode: "contain",
  },
  description: {
    fontSize: 14,
    color: "#3C3C3C",
    textAlign: "center",
    paddingHorizontal: 40,
    marginBottom: 30,
  },
  pinContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  pinDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: "#8A8A8A",
    marginHorizontal: 8,
    backgroundColor: "transparent",
  },
  pinDotFilled: {
    backgroundColor: "#5D4037",
    borderColor: "#5D4037",
  },
  linksContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 30,
  },
  linkText: {
    fontSize: 13,
    color: "#5D4037",
    marginRight: 15,
  },
  linkTextBlue: {
    fontSize: 13,
    color: "#032172",
    fontWeight: "600",
  },
  confirmButton: {
    marginHorizontal: 30,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: "center",
    marginBottom: 20,
  },
  confirmButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  numberPad: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    paddingHorizontal: 40,
    marginTop: 20,
  },
  numberButton: {
    width: "30%",
    aspectRatio: 1,
    justifyContent: "center",
    alignItems: "center",
    margin: 5,
  },
  numberButtonText: {
    fontSize: 28,
    color: "#3C3C3C",
    fontWeight: "400",
  },
});

export default PinScreen;