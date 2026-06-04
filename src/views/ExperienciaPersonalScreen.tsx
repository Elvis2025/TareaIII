import { View,StyleSheet,Text } from "react-native";
import BackGroundScreen from "../components/BackGroundScreen";
import WebView from "react-native-webview";

export default function ExperienciaPersonalScreen(){
    const videoUrl = 'https://www.youtube.com/watch?v=_v5jpNqGPeo';
    return(
        <BackGroundScreen title="Experiencia Personal" subtitle="">
            <View style={styles.container}>
                <WebView source={{uri: videoUrl}}
                allowsFullscreenVideo={true}/>
                <Text style = {styles.description}>
                    Video Explicativo de mi experiencia personal desarrollando con react native.
                </Text>
            </View>
        </BackGroundScreen>
    )
}


const styles = StyleSheet.create({
    container:{
        flex: 1,
        width: '100%',
        height: '100%',
    },
    description:{
        color: '#FFFFFF',
        fontSize: 16,
        textAlign: 'left',
        fontWeight: '500',
        marginTop: 12,
    }

});