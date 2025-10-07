import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { StyleSheet, StatusBar } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Splash from "./components/Splash";
import Login from "./components/Login";


const Stack = createNativeStackNavigator()

export default () => {
    return (
        <SafeAreaView style={styles.container}>
            <StatusBar backgroundColor="#FF9013" barStyle="dark-content" hidden/>
            <NavigationContainer>
                <Stack.Navigator initialRouteName="Splash">
                    <Stack.Screen
                        name="Splash"
                        component={Splash}
                        options={{
                            headerShown: false
                        }}
                    />
                    <Stack.Screen name="Login" component={Login}
                        options={{
                            headerLargeTitle: true,
                            headerStyle: {
                                backgroundColor: "#FF9013",
                            },
                            headerTitle: "Login",
                            headerTitleStyle:{
                                color:"#FFF"
                            }

                        }} />
                </Stack.Navigator>
            </NavigationContainer>

        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    }
})