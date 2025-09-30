import { Stack } from "expo-router";
import { Text, View, StyleSheet } from "react-native";

export default function About() {
  return (
    <>
      <View style={styles.container}>
        <Text style={styles.textStyle}>
          Edit app/about.tsx to edit this screen.
        </Text>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#25292E",
  },
  textStyle: {
    color: "#FFFFFF",
  },
});
