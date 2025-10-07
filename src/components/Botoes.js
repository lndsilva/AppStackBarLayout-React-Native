import React from "react";
import { Button, Text, ToastAndroid, View, ActivityIndicator, RefreshControl } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default () => {

    function cliqueAqui() {
        ToastAndroid.showWithGravityAndOffset(
            "Você clicou no botão",
            ToastAndroid.LONG,
            ToastAndroid.BOTTOM,
            25, 50);
    }
    return (
        <View>
            <Button title="Clique aqui"
                onPress={cliqueAqui}

            />
            <ActivityIndicator size="large"/>
            <RefreshControl refreshing/>
        </View>
    )
}