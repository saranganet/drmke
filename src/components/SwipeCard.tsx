import React, { useRef } from 'react';
import { View, StyleSheet, Animated, PanResponder, Dimensions } from 'react-native';
import { Text } from './ui/Text';
import { Avatar } from './ui/Avatar';
import { Colors } from '../theme/colors';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const SCREEN_WIDTH = Dimensions.get('window').width;
const SWIPE_THRESHOLD = 0.25 * SCREEN_WIDTH;
const SWIPE_OUT_DURATION = 250;

export interface Profile {
    id: string;
    name: string;
    headline: string;
    avatarUrl?: string;
    matchReasons: string[];
}

interface SwipeCardProps {
    profile: Profile;
    onSwipeLeft: () => void;
    onSwipeRight: () => void;
}

export const SwipeCard = ({ profile, onSwipeLeft, onSwipeRight }: SwipeCardProps) => {
    const position = useRef(new Animated.ValueXY()).current;

    const panResponder = useRef(
        PanResponder.create({
            onStartShouldSetPanResponder: () => true,
            onPanResponderMove: (event, gesture) => {
                position.setValue({ x: gesture.dx, y: gesture.dy });
            },
            onPanResponderRelease: (event, gesture) => {
                if (gesture.dx > SWIPE_THRESHOLD) {
                    forceSwipe('right');
                } else if (gesture.dx < -SWIPE_THRESHOLD) {
                    forceSwipe('left');
                } else {
                    resetPosition();
                }
            },
        })
    ).current;

    const forceSwipe = (direction: 'left' | 'right') => {
        const x = direction === 'right' ? SCREEN_WIDTH : -SCREEN_WIDTH;
        Animated.timing(position, {
            toValue: { x, y: 0 },
            duration: SWIPE_OUT_DURATION,
            useNativeDriver: false,
        }).start(() => onSwipeComplete(direction));
    };

    const onSwipeComplete = (direction: 'left' | 'right') => {
        direction === 'right' ? onSwipeRight() : onSwipeLeft();
        position.setValue({ x: 0, y: 0 }); // Reset for next card
    };

    const resetPosition = () => {
        Animated.spring(position, {
            toValue: { x: 0, y: 0 },
            useNativeDriver: false,
        }).start();
    };

    const cardStyle = {
        ...position.getLayout(),
        transform: [{
            rotate: position.x.interpolate({
                inputRange: [-SCREEN_WIDTH * 1.5, 0, SCREEN_WIDTH * 1.5],
                outputRange: ['-120deg', '0deg', '120deg'],
            }),
        }],
    };

    const likeOpacity = position.x.interpolate({
        inputRange: [0, SWIPE_THRESHOLD],
        outputRange: [0, 1],
        extrapolate: 'clamp',
    });

    const passOpacity = position.x.interpolate({
        inputRange: [-SWIPE_THRESHOLD, 0],
        outputRange: [1, 0],
        extrapolate: 'clamp',
    });

    return (
        <Animated.View style={[styles.cardContainer, cardStyle]} {...panResponder.panHandlers}>
            <View style={styles.card}>
                <View style={styles.header}>
                    <Avatar name={profile.name} url={profile.avatarUrl} size={120} />
                    <Text variant="h2" style={{ marginTop: 16 }}>{profile.name}</Text>
                    <Text variant="body" color={Colors.textMuted} align="center" style={{ marginTop: 8 }}>
                        {profile.headline}
                    </Text>
                </View>

                <View style={styles.reasonsContainer}>
                    <Text variant="h3" color={Colors.primary} style={{ marginBottom: 12 }}>
                        Why you match
                    </Text>
                    {profile.matchReasons.map((reason, index) => (
                        <View key={index} style={styles.reasonBadge}>
                            <MaterialCommunityIcons name="check-circle" size={16} color={Colors.primary} />
                            <Text variant="caption" style={{ marginLeft: 8 }}>{reason}</Text>
                        </View>
                    ))}
                </View>

                {/* Swipe Indicators */}
                <Animated.View style={[styles.stamp, styles.likeStamp, { opacity: likeOpacity }]}>
                    <Text variant="h1" color={Colors.success}>CONNECT</Text>
                </Animated.View>
                <Animated.View style={[styles.stamp, styles.passStamp, { opacity: passOpacity }]}>
                    <Text variant="h1" color={Colors.error}>PASS</Text>
                </Animated.View>
            </View>
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    cardContainer: {
        ...StyleSheet.absoluteFillObject,
        alignItems: 'center',
        justifyContent: 'center',
    },
    card: {
        width: SCREEN_WIDTH * 0.85,
        height: '75%',
        backgroundColor: Colors.surface,
        borderRadius: 24,
        padding: 24,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.4,
        shadowRadius: 12,
        elevation: 8,
        borderWidth: 1,
        borderColor: Colors.border,
    },
    header: {
        alignItems: 'center',
        marginBottom: 32,
    },
    reasonsContainer: {
        flex: 1,
    },
    reasonBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(212, 175, 55, 0.1)', // D4AF37 with 10% opacity
        padding: 12,
        borderRadius: 12,
        marginBottom: 8,
    },
    stamp: {
        position: 'absolute',
        top: 40,
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderWidth: 4,
        borderRadius: 8,
        transform: [{ rotate: '-15deg' }],
    },
    likeStamp: {
        left: 40,
        borderColor: Colors.success,
    },
    passStamp: {
        right: 40,
        borderColor: Colors.error,
        transform: [{ rotate: '15deg' }],
    },
});
