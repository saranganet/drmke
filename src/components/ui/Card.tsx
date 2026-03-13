import React from 'react';
import { View, StyleSheet, ViewProps } from 'react-native';
import { Colors } from '../../theme/colors';

interface CardProps extends ViewProps {
    children: React.ReactNode;
}

export const Card = ({ children, style, ...props }: CardProps) => {
    return (
        <View style={[styles.card, style]} {...props}>
            {children}
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: Colors.surface,
        borderRadius: 16,
        padding: 16,
        marginVertical: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
    },
});
