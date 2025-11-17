// src/components/auth/AuthInput.tsx
import React from "react";
import { View, Text, TextInput, StyleSheet } from "react-native";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";

const ICONS = {
    email: <MaterialIcons name="email" size={20} color="#8A8A8A" />,
    password: <Ionicons name="lock-closed" size={20} color="#8A8A8A" />,
};

type AuthInputProps = {
    label?: string;
    placeholder?: string;
    value: string;
    onChangeText: (text: string) => void;
    type?: "text" | "email" | "password";
};

export default function AuthInput({
                                      label,
                                      placeholder,
                                      value,
                                      onChangeText,
                                      type = "text",
                                  }: AuthInputProps) {
    const isPassword = type === "password";
    const icon =
        type === "email" ? ICONS.email : isPassword ? ICONS.password : null;

    return (
        <View style={styles.wrapper}>
            {!!label && <Text style={styles.label}>{label}</Text>}

            <View style={styles.inputContainer}>
                {icon}
                <TextInput
                    style={styles.input}
                    placeholder={placeholder}
                    placeholderTextColor="#9E9E9E"
                    secureTextEntry={isPassword}
                    autoCapitalize="none"
                    value={value}
                    onChangeText={onChangeText}
                />
                {isPassword && (
                    <Ionicons name="eye-outline" size={20} color="#8A8A8A" />
                )}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    wrapper: {
        marginBottom: 16,
    },
    label: {
        marginBottom: 6,
        color: "#111827",
        fontWeight: "600",
    },
    inputContainer: {
        flexDirection: "row",
        alignItems: "center",
        borderWidth: 1,
        borderColor: "#E5E7EB",
        borderRadius: 12,
        paddingHorizontal: 12,
        paddingVertical: 14,
        backgroundColor: "#FFFFFF",
    },
    input: {
        flex: 1,
        marginLeft: 10,
        fontSize: 16,
        color: "#111827",
    },
});
