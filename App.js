import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

// Import les 5 écrans
import IndexScreen from "./index";
import LoginScreen from "./login";
import ProfileScreen from "./profile";
import SignUpStep1Screen from "./signupstep1";
import SignUpStep2Screen from "./signupstep2";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Index" component={IndexScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="SignUpStep1" component={SignUpStep1Screen} />
        <Stack.Screen name="SignUpStep2" component={SignUpStep2Screen} />
        <Stack.Screen name="Profile" component={ProfileScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
