import { router } from "expo-router";
import { useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";

export default function Step1() {
  const [role, setRole] = useState("");

  return (
    <View style={{ flex: 1, justifyContent: "center", padding: 20 }}>
      <Text style={{ fontSize: 24, marginBottom: 20 }}>Choose Role</Text>

      {["user", "recruiter", "company"].map((r) => (
        <TouchableOpacity
          key={r}
          onPress={() => setRole(r)}
          style={{
            padding: 15,
            borderWidth: 1,
            marginBottom: 10,
            backgroundColor: role === r ? "#ddd" : "white",
          }}
        >
          <Text>{r}</Text>
        </TouchableOpacity>
      ))}

      <TouchableOpacity
        onPress={() =>
          router.push({
            pathname: "/signup-step2",
            params: { role },
          })
        }
        style={{ backgroundColor: "black", padding: 15, marginTop: 20 }}
      >
        <Text style={{ color: "white", textAlign: "center" }}>Continue</Text>
      </TouchableOpacity>
    </View>
  );
}
