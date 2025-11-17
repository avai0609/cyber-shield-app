// src/components/auth/AuthLayout.tsx
import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";

type AuthLayoutProps = {
    title: string;
    subtitle: string;
    showBack?: boolean;
    onBackPress?: () => void;
    children: React.ReactNode;
    footer?: React.ReactNode;
};

export default function AuthLayout({
                                       title,
                                       subtitle,
                                       showBack = false,
                                       onBackPress,
                                       children,
                                       footer,
                                   }: AuthLayoutProps) {
    return (
        <View style={styles.container}>
            {/* Back button */}
            {showBack && (
                <TouchableOpacity style={styles.backButton} onPress={onBackPress}>
                    <View style={styles.backCircle}>
                        <Ionicons name="chevron-back" size={20} color="#000" />
                    </View>
                </TouchableOpacity>
            )}

            {/* Logo */}
            <View style={styles.logoWrapper}>
                <LinearGradient
                    colors={["#7a5cff", "#6a3dfc"]}
                    style={styles.logo}
                >
                    <Ionicons name="flash" size={40} color="#fff" />
                </LinearGradient>
            </View>

            {/* Header */}
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.subtitle}>{subtitle}</Text>

            {/* Content (form) */}
            <View style={styles.content}>{children}</View>

            {/* Footer (optional) */}
            {footer && <View style={styles.footer}>{footer}</View>}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 24,
        paddingTop: 20,
        backgroundColor: "#F6F7FB",
    },
    backButton: {
        marginTop: 15,
    },
    backCircle: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: "#fff",
        justifyContent: "center",
        alignItems: "center",
        shadowColor: "#000",
        shadowOpacity: 0.05,
        shadowRadius: 5,
        shadowOffset: { width: 0, height: 2 },
        elevation: 2,
    },
    logoWrapper: {
        alignItems: "center",
        marginTop: 10,
    },
    logo: {
        width: 80,
        height: 80,
        borderRadius: 20,
        justifyContent: "center",
        alignItems: "center",
    },
    title: {
        fontSize: 30,
        fontWeight: "700",
        textAlign: "center",
        marginTop: 18,
        color: "#111827",
    },
    subtitle: {
        textAlign: "center",
        fontSize: 14,
        color: "#6B7280",
        marginBottom: 28,
    },
    content: {
        flexGrow: 1,
    },
    footer: {
        marginBottom: 24,
        alignItems: "center",
    },
});
