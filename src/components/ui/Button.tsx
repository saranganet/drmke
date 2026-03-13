import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, StyleProp, ViewStyle } from 'react-native';
import { Colors } from '../../theme/colors';

interface ButtonProps {
    title: string;
    onPress: () => void;
    variant?: 'primary' | 'secondary' | 'outline';
    disabled?: boolean;
    style?: StyleProp<ViewStyle>;
}

export const Button = ({ title, onPress, variant = 'primary', disabled = false, style }: ButtonProps) => {
    return (
        <TouchableOpacity
            style={[
                styles.button,
                variant === 'primary' && styles.primary,
                variant === 'secondary' && styles.secondary,
                variant === 'outline' && styles.outline,
                disabled && styles.disabled,
                style,
            ]}
            onPress={onPress}
            disabled={disabled}
            activeOpacity={0.8}
        >
            <Text style={[
                styles.text,
                variant === 'outline' && styles.textOutline,
                disabled && styles.textDisabled,
            ]}>
                {title}
            </Text>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    button: {
        height: 52,
        borderRadius: 26,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 24,
        marginVertical: 8,
    },
    primary: {
        backgroundColor: Colors.primary, // Gold
    },
    secondary: {
        backgroundColor: Colors.surface,
    },
    outline: {
        backgroundColor: 'transparent',
        borderWidth: 2,
        borderColor: Colors.primary,
    },
    disabled: {
        backgroundColor: Colors.border,
        borderColor: Colors.border,
    },
    text: {
        color: Colors.background,
        fontSize: 16,
        fontWeight: 'bold',
        letterSpacing: 0.5,
    },
    textOutline: {
        color: Colors.primary,
    },
    textDisabled: {
        color: Colors.textMuted,
    },
});
