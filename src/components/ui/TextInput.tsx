import React from 'react';
import { TextInput as RNTextInput, StyleSheet, TextInputProps, View } from 'react-native';
import { Colors } from '../../theme/colors';
import { Text } from './Text';

interface CustomTextInputProps extends TextInputProps {
    label?: string;
    error?: string;
}

export const TextInput = ({ label, error, style, ...props }: CustomTextInputProps) => {
    return (
        <View style={styles.container}>
            {label && <Text variant="caption" style={styles.label}>{label}</Text>}
            <RNTextInput
                style={[
                    styles.input,
                    error ? styles.inputError : null,
                    style,
                ]}
                placeholderTextColor={Colors.textMuted}
                {...props}
            />
            {error && <Text variant="caption" color={Colors.error} style={styles.error}>{error}</Text>}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginVertical: 8,
        width: '100%',
    },
    label: {
        marginBottom: 8,
        color: Colors.text,
    },
    input: {
        backgroundColor: Colors.surface,
        borderColor: Colors.border,
        borderWidth: 1,
        borderRadius: 12,
        paddingHorizontal: 16,
        height: 52,
        color: Colors.text,
        fontSize: 16,
    },
    inputError: {
        borderColor: Colors.error,
    },
    error: {
        marginTop: 4,
    },
});
