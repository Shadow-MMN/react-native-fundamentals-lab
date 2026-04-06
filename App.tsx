import { StatusBar } from "expo-status-bar";
import { StyleSheet, View, TouchableOpacity, Text } from "react-native";
import { useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import SocialMediaBar from "./src/components/SocialMediaBar";
import CustomButton from "./src/components/CustomButton";
import Settings from "./src/settings";
import ProductList from "./src/components/ProductList";

const Stack = createNativeStackNavigator();

function HomeScreen({ navigation }: any) {
  const [isColumn, setIsColumn] = useState(false);

  return (
    <View style={styles.container}>
      <View style={[styles.boxContainer, isColumn && styles.columnContainer]}>
        <View style={[styles.box, styles.redBox]} />
        <View style={[styles.box, styles.greenBox]} />
        <View style={[styles.box, styles.blueBox]} />
      </View>
      <CustomButton
        title="Toggle Layout"
        onPress={() => setIsColumn(!isColumn)}
      />
      <TouchableOpacity
        style={styles.settingsButton}
        onPress={() => navigation.navigate("Settings")}
      >
        <Text style={styles.settingsButtonText}>Go to Settings</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.settingsButton}
        onPress={() => navigation.navigate("ProductList")}
      >
        <Text style={styles.settingsButtonText}>Product List</Text>
      </TouchableOpacity>
      <SocialMediaBar />
      <StatusBar style="auto" />
    </View>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Settings" component={Settings} />
        <Stack.Screen name="ProductList" component={ProductList} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  boxContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    padding: 20,
  },
  columnContainer: {
    flexDirection: "column",
  },
  box: {
    width: 80,
    height: 80,
  },
  redBox: {
    backgroundColor: "red",
  },
  greenBox: {
    backgroundColor: "green",
  },
  blueBox: {
    backgroundColor: "blue",
  },
  settingsButton: {
    backgroundColor: "#34C759",
    padding: 15,
    borderRadius: 8,
    marginTop: 10,
  },
  settingsButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});