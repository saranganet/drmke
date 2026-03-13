import React from 'react';
import { Text as RNText, StyleSheet, TextProps } from 'react-native';
import { Colors } from '../../theme/colors';

interface CustomTextProps extends TextProps {
    variant?: 'h1' | 'h2' | 'h3' | 'body' | 'caption';
    color?: string;
    weight?: 'normal' | 'bold' | '500' | '600' | '700';
    align?: 'auto' | 'left' | 'right' | 'center' | 'justify';
}

export const Text = ({
    variant = 'body',
    color = Colors.text,
    weight,
    align,
    style,
    children,
    ...props
}: CustomTextProps) => {
    return (
        <RNText
            style={[
                styles[variant],
                { color },
                weight && { fontWeight: weight },
                align && { textAlign: align },
                style,
            ]}
            {...props}
        >
            {children}
        </RNText>
    );
};

const styles = StyleSheet.create({
    h1: {
        fontSize: 32,
        fontWeight: 'bold',
        letterSpacing: -0.5,
    },
    h2: {
        fontSize: 24,
        fontWeight: 'bold',
        letterSpacing: -0.5,
    },
    h3: {
        fontSize: 20,
        fontWeight: '600',
    },
    body: {
        fontSize: 16,
        lineHeight: 24,
    },
    caption: {
        fontSize: 14,
        lineHeight: 20,
        color: Colors.textMuted,
    },
});
