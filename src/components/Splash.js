import React from "react";
import { View, StyleSheet, Text, Image } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Button } from "@react-navigation/elements";


export default props => {

    const navigation = useNavigation()

    return (
        <View style={styles.container}>
            <Image source={require('../assets/logo_mochila.png')} style={styles.img} />
            <Button onPress={() => navigation.navigate('Login')} style={styles.btnLogin}>
                Login
            </Button>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",

    },
    txtFonte: {
        fontSize: 30
    },
    btnLogin: {
        margin: 20,
    }
})