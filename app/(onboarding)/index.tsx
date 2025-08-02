import { View, StyleSheet, Image } from "react-native";
import { useRouter } from "expo-router";
import { Button } from "@/components/Button";
import Text from "@/components/Text";
import spacing from "@/theme/spaces";
// const { Hyperliquid } = require('hyperliquid');

export default function Index() {
    const router = useRouter();

    return (
        <View style={styles.container}>
            
            <View style={styles.imageContainer}>
                <Image
                    source={require('@/assets/images/illustration-intro.png')}
                    style={styles.image}
                />
                <Text style={styles.title} variant="H3Medium">
                    {'Welcome to Crypto'}
                </Text>
                <Text style={styles.subtitle} variant="BodyRegular">
                    {'Create a brand new wallet or add an existing one to get started easily.'}
                </Text>
            </View>
            <View style={styles.buttonContainer}>
                <Button title="Create a new Wallet" onPress={() =>router.push("/set-wallet-name")} variant="whiteButton" />
                <Button title="Add an Existing Wallet" onPress={() => console.log('Button clicked')} variant="blackButton" />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "space-between",
        alignItems: "center",
        backgroundColor: 'black',
        padding: 14,
        paddingBottom: 40,
    },
    imageContainer: {
        flex: 1,
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
    },
    image: {
        resizeMode: 'contain',
        borderColor: 'white',
        marginBottom: spacing.lg,
    },
    title: {
        color: 'white',
        marginBottom: spacing.md,
    },
    subtitle: {
        color: 'white',
    },
    buttonContainer: {
        width: '100%',
    },
});