import React from "react";
import { View, Text, Button, Image, ScrollView, StyleSheet } from "react-native";

export default function HomeScreen({ route, navigation }) {
  const { username } = route.params || {};

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      <View style={styles.container}>
        <Image
          source={{ uri: "https://reactnative.dev/img/tiny_logo.png" }}
          style={styles.logo}
        />
        <Text style={styles.welcome}>
          Welcome {username ? username : "Guest"}!
        </Text>
        <Button title="Go Back to Login" onPress={() => navigation.goBack()} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: { flexGrow: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  container: { alignItems: "center" },
  logo: { width: 100, height: 100, marginBottom: 20 },
  welcome: { fontSize: 20, marginBottom: 20 },
});
