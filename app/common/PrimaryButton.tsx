// src/components/common/PrimaryButton.tsx
import React from "react";
import { Text, TouchableOpacity, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

type PrimaryButtonProps = {
    title: string;
    onPress: () => void;
};

export default function PrimaryButton({ title, onPress }: PrimaryButtonProps) {
    return (
        <TouchableOpacity onPress={onPress} style={styles.buttonWrapper}>
            <LinearGradient
                colors={["#6A4DFD", "#8C53FF"]}
                style={styles.gradient}
            >
                <Text style={styles.text}>{title}</Text>
            </LinearGradient>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    buttonWrapper: {
        marginTop: 10,
    },
    gradient: {
        paddingVertical: 16,
        borderRadius: 14,
        alignItems: "center",
    },
    text: {
        color: "#FFFFFF",
        fontSize: 16,
        fontWeight: "700",
    },
});
