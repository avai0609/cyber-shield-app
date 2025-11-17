// src/components/common/GoogleButton.tsx
import React from "react";
import { Text, TouchableOpacity, StyleSheet } from "react-native";
import { AntDesign } from "@expo/vector-icons";

type GoogleButtonProps = {
    title?: string;
    onPress: () => void;
};

export default function GoogleButton({
                                         title = "Continue with Google",
                                         onPress,
                                     }: GoogleButtonProps) {
    return (
        <TouchableOpacity style={styles.button} onPress={onPress}>
            <AntDesign name="google" size={20} color="#000" />
            <Text style={styles.text}>{title}</Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    button: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 14,
        borderWidth: 1,
        borderColor: "#E5E7EB",
        paddingVertical: 15,
        backgroundColor: "#FFFFFF",
    },
    text: {
        marginLeft: 10,
        fontSize: 16,
        fontWeight: "600",
        color: "#111827",
    },
});
