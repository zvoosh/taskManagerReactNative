import { View } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "./src/screens/HomeScreen";
import Footer from "./src/components/Footer";

const Stack = createNativeStackNavigator();

export default function App() {
    return (
        <NavigationContainer>
            <View className="flex-1">
                <Stack.Navigator
                    initialRouteName="Home"
                    screenOptions={{ headerShown: false }}
                >
                    <Stack.Screen name="Home" component={HomeScreen} />
                </Stack.Navigator>
                <Footer />
            </View>
        </NavigationContainer>
    );
}