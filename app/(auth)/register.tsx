// app/(auth)/register.tsx
import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";

import AuthLayout from "../components/AuthLayout";
import AuthInput from "../components/AuthInput";
import PrimaryButton from "../common/PrimaryButton";
import GoogleButton from "../common/GoogleButton";

const Register: React.FC = () => {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    return (
        <AuthLayout
            title="Create Account"
            subtitle="Sign up to get started with your account"
            showBack
            onBackPress={() => router.back()}
            footer={
                <View style={styles.footerRow}>
                    <Text style={styles.footerText}>Already have an account?</Text>
                    <TouchableOpacity onPress={() => router.push("/(auth)/login")}>
                        <Text style={styles.footerLink}> Log In</Text>
                    </TouchableOpacity>
                </View>
            }
        >
            <AuthInput
                label="Email Address"
                placeholder="Enter your email"
                type="email"
                value={email}
                onChangeText={setEmail}
            />

            <AuthInput
                label="Password"
                placeholder="Create a password"
                type="password"
                value={password}
                onChangeText={setPassword}
            />

            <Text style={styles.helperText}>
                Password must be at least 8 characters long
            </Text>

            <PrimaryButton
                title="Continue"
                onPress={() => {
                    // TODO: go to step 2 route
                    // router.push("/(auth)/register-step-2");
                }}
            />

            {/* Divider */}
            <View style={styles.dividerWrapper}>
                <View style={styles.divider} />
                <Text style={styles.dividerText}>OR SIGN UP WITH</Text>
                <View style={styles.divider} />
            </View>

            <GoogleButton
                title="Sign Up with Google"
                onPress={() => {
                    // TODO: Google sign-up
                }}
            />

            <Text style={styles.termsText}>
                By continuing, you agree to our{" "}
                <Text style={styles.link}>Terms of Service</Text> and{" "}
                <Text style={styles.link}>Privacy Policy</Text>
            </Text>
        </AuthLayout>
    );
};

const styles = StyleSheet.create({
    helperText: {
        marginTop: 4,
        marginBottom: 12,
        fontSize: 12,
        color: "#9CA3AF",
    },
    dividerWrapper: {
        flexDirection: "row",
        alignItems: "center",
        marginVertical: 22,
    },
    divider: {
        flex: 1,
        height: 1,
        backgroundColor: "#E5E7EB",
    },
    dividerText: {
        marginHorizontal: 10,
        color: "#9CA3AF",
        fontWeight: "500",
    },
    termsText: {
        textAlign: "center",
        fontSize: 12,
        color: "#9CA3AF",
        marginTop: 8,
    },
    link: {
        color: "#5A42F5",
        fontWeight: "600",
    },
    footerRow: {
        flexDirection: "row",
        justifyContent: "center",
        marginTop: 16,
    },
    footerText: {
        color: "#6B7280",
    },
    footerLink: {
        color: "#5A42F5",
        fontWeight: "700",
    },
});

export default Register;
