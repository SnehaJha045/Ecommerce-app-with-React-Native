import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
    StatusBar,
    Image
} from 'react-native';

import { Ionicons, FontAwesome } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

export default function RegisterScreen() {

    const router = useRouter();

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" />

            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
            >

                {/* Top Background */}
                <View style={styles.topBackground} />

                {/* Header */}
                <View style={styles.header}>

                    <TouchableOpacity
                        onPress={() => router.back()}
                        style={styles.backButton}
                    >
                        <Ionicons
                            name="chevron-back"
                            size={25}
                            color="#304B78"
                        />
                    </TouchableOpacity>

                </View>

                {/* Heading */}
                <View style={styles.headingContainer}>
                    <Text style={styles.heading}>
                        Create Account
                    </Text>

                    <Text style={styles.subHeading}>
                        Let's get you started!
                    </Text>
                </View>

                {/* Full Name */}
                <View style={styles.inputContainer}>
                    <Ionicons
                        name="person"
                        size={21}
                        color="#668CCB"
                    />

                    <TextInput
                        style={styles.input}
                        placeholder="Full Name"
                        placeholderTextColor="#8498B5"
                        autoCapitalize="words"
                    />
                </View>

                {/* Full Name */}
                <View style={styles.inputContainer}>
                    <Ionicons
                        name="phone-portrait"
                        size={21}
                        color="#668CCB"
                    />

                    <TextInput
                        style={styles.input}
                        placeholder="Phone Number"
                        placeholderTextColor="#8498B5"
                        keyboardType="phone-pad"
                        autoCapitalize="none"
                    />
                </View>

                {/* Email */}
                <View style={styles.inputContainer}>
                    <Ionicons
                        name="mail"
                        size={21}
                        color="#668CCB"
                    />

                    <TextInput
                        style={styles.input}
                        placeholder="Email Address"
                        placeholderTextColor="#8498B5"
                        keyboardType="email-address"
                        autoCapitalize="none"
                    />
                </View>

                {/* Password */}
                <View style={styles.inputContainer}>
                    <Ionicons
                        name="lock-closed"
                        size={21}
                        color="#668CCB"
                    />

                    <TextInput
                        style={styles.input}
                        placeholder="Password"
                        placeholderTextColor="#8498B5"
                        secureTextEntry
                    />
                </View>

                {/* Confirm Password */}
                <View style={styles.inputContainer}>
                    <Ionicons
                        name="lock-closed"
                        size={21}
                        color="#668CCB"
                    />

                    <TextInput
                        style={styles.input}
                        placeholder="Confirm Password"
                        placeholderTextColor="#8498B5"
                        secureTextEntry
                    />
                </View>

                {/* Sign Up Button */}
                <TouchableOpacity style={styles.registerButton}>
                    <Text style={styles.registerButtonText}>
                        Sign Up
                    </Text>
                </TouchableOpacity>

                {/* Continue With */}
                <View style={styles.dividerContainer}>

                    <View style={styles.divider} />

                    <Text style={styles.dividerText}>
                        or continue with
                    </Text>

                    <View style={styles.divider} />

                </View>

                {/* Social Login Buttons */}
                <View style={styles.socialContainer}>

                    {/* Google */}
                    <TouchableOpacity style={styles.socialButton}>
                        <FontAwesome
                            name="google"
                            size={23}
                            color="#4285F4"
                        />
                    </TouchableOpacity>

                    {/* Apple */}
                    <TouchableOpacity style={styles.socialButton}>
                        <Ionicons
                            name="logo-apple"
                            size={25}
                            color="#000000"
                        />
                    </TouchableOpacity>

                </View>

                {/* Login Link */}
                <View style={styles.loginContainer}>

                    <Text style={styles.loginQuestion}>
                        Already have an account?
                    </Text>

                    <TouchableOpacity
                        onPress={() => router.push('/login')}
                    >
                        <Text style={styles.loginText}>
                            Login
                        </Text>
                    </TouchableOpacity>

                </View>

            </ScrollView>

            {/* Bottom Background */}
            <View style={styles.bottomBackground} />

        </SafeAreaView>
    );
}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: '#F5F9FF',
    },

    scrollContent: {
        flexGrow: 1,
        paddingHorizontal: 25,
        paddingBottom: 25,
    },

    topBackground: {
        position: 'absolute',
        top: -150,
        left: -100,
        width: 400,
        height: 350,
        backgroundColor: '#DCEAFF',
        borderRadius: 180,
    },

    // Header
    header: {
        height: 125,
        justifyContent: 'flex-start',
        position: 'relative',
    },

    backButton: {
        marginTop: 12,
        width: 35,
        height: 35,
        justifyContent: 'center',
    },

    rocket: {
        position: 'absolute',
        width: 115,
        height: 115,
        right: 0,
        top: 5,
    },

    // Heading
    headingContainer: {
        alignItems: 'flex-start',
        marginBottom: 25,
    },

    heading: {
        fontSize: 30,
        fontWeight: 'bold',
        color: '#243F78',
    },

    subHeading: {
        fontSize: 17,
        color: '#647A9E',
        marginTop: 5,
    },

    // Input Fields
    inputContainer: {
        width: '100%',
        height: 55,
        borderWidth: 1.3,
        borderColor: '#D5E3F5',
        borderRadius: 17,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 17,
        marginBottom: 13,
        backgroundColor: '#FFFFFF',
    },

    input: {
        flex: 1,
        fontSize: 15,
        color: '#304B78',
        marginLeft: 14,
    },

    // Sign Up Button
    registerButton: {
        width: '100%',
        height: 55,
        backgroundColor: '#527FCB',
        borderRadius: 17,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 3,
        elevation: 3,
    },

    registerButtonText: {
        color: '#FFFFFF',
        fontSize: 19,
        fontWeight: 'bold',
    },

    // Divider
    dividerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 22,
        marginBottom: 15,
    },

    divider: {
        flex: 1,
        height: 1,
        backgroundColor: '#D5E3F5',
    },

    dividerText: {
        fontSize: 13,
        color: '#647A9E',
        marginHorizontal: 12,
    },

    // Social Buttons
    socialContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 18,
    },

    socialButton: {
        width: 65,
        height: 48,
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#D5E3F5',
        borderRadius: 13,
        justifyContent: 'center',
        alignItems: 'center',
    },

    // Login Link
    loginContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 25,
    },

    loginQuestion: {
        fontSize: 14,
        color: '#647A9E',
        marginRight: 5,
    },

    loginText: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#527FCB',
    },

    bottomBackground: {
        position: 'absolute',
        bottom: -90,
        right: -100,
        width: 300,
        height: 180,
        borderRadius: 150,
        backgroundColor: '#DCEAFF',
        zIndex: -1,
    },

});
