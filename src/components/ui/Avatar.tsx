import React from 'react';
import { View, Image, StyleSheet } from 'react-native';
import { Colors } from '../../theme/colors';
import { Text } from './Text';

interface AvatarProps {
    url?: string;
    name: string;
    size?: number;
}

export const Avatar = ({ url, name, size = 64 }: AvatarProps) => {
    const getInitials = (name: string) => {
        return name
            .split(' ')
            .map(n => n[0])
            .join('')
            .toUpperCase()
            .slice(0, 2);
    };

    if (url) {
        return (
            <Image
                source={{ uri: url }}
                style={[styles.container, { width: size, height: size, borderRadius: size / 2 }]}
            />
        );
    }

    return (
        <View
            style={[
                styles.container,
                styles.placeholderContainer,
                { width: size, height: size, borderRadius: size / 2 },
            ]}
        >
            <Text variant="h3" color={Colors.background} style={{ fontSize: size * 0.4 }}>
                {getInitials(name)}
            </Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: Colors.surface,
        overflow: 'hidden',
    },
    placeholderContainer: {
        backgroundColor: Colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
    },
});
