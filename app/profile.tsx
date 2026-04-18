import { useRouter } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Profile() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Profile 👤</Text>

      <Text style={styles.info}>Name: User</Text>
      <Text style={styles.info}>Email: user@email.com</Text>

      <TouchableOpacity
        style={styles.btn}
        onPress={() => router.push("/swipe")}
      >
        <Text style={styles.text}>Start Swiping</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push("/")}>
        <Text style={{ color: "#fff", marginTop: 20 }}>Go Home</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#050B18",
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    color: "#fff",
    fontSize: 24,
    marginBottom: 20,
  },
  info: {
    color: "#fff",
    marginBottom: 10,
  },
  btn: {
    backgroundColor: "#00C8FF",
    padding: 15,
    borderRadius: 10,
    marginTop: 20,
  },
  text: {
    color: "#fff",
  },
});
