import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
    StatusBar
} from 'react-native';

import { Ionicons, FontAwesome } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

export default function LoginScreen() {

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
                        Welcome Back!
                    </Text>

                    <Text style={styles.subHeading}>
                        Login to continue
                    </Text>

                </View>

                {/* Email Input */}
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

                {/* Password Input */}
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

                    <TouchableOpacity>
                        <Ionicons
                            name="eye-off-outline"
                            size={21}
                            color="#668CCB"
                        />
                    </TouchableOpacity>

                </View>

                {/* Forgot Password */}
                <TouchableOpacity style={styles.forgotContainer}>
                    <Text style={styles.forgotText}>
                        Forgot Password?
                    </Text>
                </TouchableOpacity>

                {/* Login Button */}
                <TouchableOpacity style={styles.loginButton}>
                    <Text style={styles.loginButtonText}>
                        Login
                    </Text>
                </TouchableOpacity>

                {/* Divider */}
                <View style={styles.dividerContainer}>

                    <View style={styles.divider} />

                    <Text style={styles.dividerText}>
                        or continue with
                    </Text>

                    <View style={styles.divider} />

                </View>

                {/* Social Login */}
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

                {/* Register Link */}
                <View style={styles.signupContainer}>

                    <Text style={styles.signupQuestion}>
                        Don't have an account?
                    </Text>

                    <TouchableOpacity
                        onPress={() => router.push('/register')}
                    >
                        <Text style={styles.signupText}>
                            Sign Up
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

    // Top Background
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
    },

    backButton: {
        marginTop: 12,
        width: 35,
        height: 35,
        justifyContent: 'center',
    },

    // Heading
    headingContainer: {
        alignItems: 'flex-start',
        marginBottom: 30,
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
        height: 60,
        borderWidth: 1.3,
        borderColor: '#D5E3F5',
        borderRadius: 17,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 17,
        marginBottom: 17,
        backgroundColor: '#FFFFFF',
    },

    input: {
        flex: 1,
        fontSize: 15,
        color: '#304B78',
        marginLeft: 14,
    },

    // Forgot Password
    forgotContainer: {
        width: '100%',
        alignItems: 'flex-end',
        marginTop: -3,
        marginBottom: 25,
    },

    forgotText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#527FCB',
    },

    // Login Button
    loginButton: {
        width: '100%',
        height: 58,
        backgroundColor: '#527FCB',
        borderRadius: 17,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 3,
    },

    loginButtonText: {
        color: '#FFFFFF',
        fontSize: 19,
        fontWeight: 'bold',
    },

    // Divider
    dividerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 25,
        marginBottom: 17,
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

    // Sign Up Link
    signupContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 25,
        width: '100%',
    },

    signupQuestion: {
        fontSize: 14,
        color: '#647A9E',
        marginRight: 5,
    },

    signupText: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#527FCB',
    },

    // Bottom Background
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
