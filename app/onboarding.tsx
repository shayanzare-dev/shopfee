import {
  View,
  Text,
  Image,
  FlatList,
  Dimensions,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { useRef, useState } from "react";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

const { width } = Dimensions.get("window");

const slides = [
  {
    id: 1,
    title: "Choose and customize your Drinks",
    description:
      "Customize your own drink exactly how you like it by adding any topping you like!!!",
    image: require("../assets/images/onboarding/step_one.png"),
  },
  {
    id: 2,
    title: "Quickly and easly",
    description:
      "You can place your order quickly and easly without wasting time. You can also schedule orders via your smarthphone.",
    image: require("../assets/images/onboarding/step_two.png"),
  },
  {
    id: 3,
    title: "Get and Redeem Voucher",
    description:
      "Exciting prizes await you! Redeem yours by collecting all the points after purchase in the app!",
    image: require("../assets/images/onboarding/step_three.png"),
  },
];

export default function Onboarding() {
  const [index, setIndex] = useState(0);
  const flatListRef = useRef<FlatList<(typeof slides)[0]> | null>(null);

  const handleScroll = (e: {
    nativeEvent: { contentOffset: { x: number } };
  }) => {
    const x = e.nativeEvent.contentOffset.x;
    setIndex(Math.round(x / width));
  };

  const next = () => {
    if (index < slides.length - 1) {
      flatListRef.current?.scrollToIndex({ index: index + 1 });
    } else {
      router.replace("/register");
    }
  };

  return (
    <View style={styles.container}>
      <FlatList
        ref={flatListRef}
        data={slides}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.slide}>
            <Image source={item.image} style={styles.image} />
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.text}>{item.description}</Text>
          </View>
        )}
      />

      <View style={styles.bottomContainer}>
        <View style={styles.indicatorContainer}>
          {slides.map((_, i) => (
            <View
              key={i}
              style={[styles.indicator, index === i && styles.indicatorActive]}
            />
          ))}
        </View>

        <TouchableOpacity style={styles.button} onPress={next}>
          <View style={styles.buttonContent}>
            <Text style={styles.buttonText}>
              {index === slides.length - 1 ? "Login/Register" : "Next"}
            </Text>
            <Ionicons
              name="arrow-forward"
              size={20}
              color="#fff"
              style={{ marginLeft: 8 }}
            />
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: "#5D4037",
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 10,
    marginBottom: 20,
  },

  buttonContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },

  buttonText: { color: "#fff", fontSize: 16 },

  bottomContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    bottom: 20,
  },
  container: { flex: 1, backgroundColor: "#fff" },
  slide: {
    width,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#fff",
  },
  image: { width: 250, height: 250, resizeMode: "contain", marginBottom: 30 },
  title: {
    fontSize: 26,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 10,
  },
  text: { fontSize: 16, opacity: 0.6, textAlign: "center" },

  indicatorContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 20,
    color: "#5D4037",
  },
  indicator: {
    width: 8,
    height: 8,
    borderRadius: 50,
    backgroundColor: "#ccc",
    marginHorizontal: 5,
  },
  indicatorActive: { backgroundColor: "#5D4037", width: 20 },

  // button: {
  //   backgroundColor: "#000",
  //   paddingVertical: 14,
  //   alignSelf: "center",
  //   paddingHorizontal: 40,
  //   borderRadius: 10,
  //   marginBottom: 40,
  // },
  // buttonText: { color: "#fff", fontSize: 16 },
});
