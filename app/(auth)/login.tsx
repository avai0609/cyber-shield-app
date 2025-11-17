// app/(auth)/login.tsx
import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";

import AuthLayout from "../components//AuthLayout";
import AuthInput from "../components/AuthInput";
import PrimaryButton from "../common/PrimaryButton";
import GoogleButton from "..//common/GoogleButton";

const Login: React.FC = () => {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    return (
        <AuthLayout
            title="Welcome Back"
            subtitle="Sign in to continue to your account"
            showBack={false}
            footer={
                <View style={styles.footerRow}>
                    <Text style={styles.footerText}>Don't have an account?</Text>
                    <TouchableOpacity onPress={() => router.push("/(auth)/register")}>
                        <Text style={styles.footerLink}> Sign Up</Text>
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
                placeholder="Enter your password"
                type="password"
                value={password}
                onChangeText={setPassword}
            />

            <TouchableOpacity
                style={styles.forgotWrapper}
                onPress={() => {
                    // TODO: forgot password route
                }}
            >
                <Text style={styles.forgotText}>Forgot Password?</Text>
            </TouchableOpacity>

            <PrimaryButton
                title="Login"
                onPress={() => {
                    // TODO: call login API
                }}
            />

            {/* Divider */}
            <View style={styles.dividerWrapper}>
                <View style={styles.divider} />
                <Text style={styles.dividerText}>OR CONTINUE WITH</Text>
                <View style={styles.divider} />
            </View>

            <GoogleButton
                title="Login with Google"
                onPress={() => {
                    // TODO: Google login
                }}
            />
        </AuthLayout>
    );
};

const styles = StyleSheet.create({
    forgotWrapper: {
        alignItems: "flex-end",
        marginTop: 8,
        marginBottom: 10,
    },
    forgotText: {
        color: "#5A42F5",
        fontWeight: "600",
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
    footerRow: {
        flexDirection: "row",
        justifyContent: "center",
    },
    footerText: {
        color: "#6B7280",
    },
    footerLink: {
        color: "#5A42F5",
        fontWeight: "700",
    },
});

export default Login;
