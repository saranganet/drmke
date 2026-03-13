import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from '../../components/ui/Text';
import { Colors } from '../../theme/colors';
import { SwipeCard, Profile } from '../../components/SwipeCard';
import { useWallet } from '../../context/WalletContext';
import { useAlert } from '../../context/AlertContext';

const MOCK_PROFILES: Profile[] = [
    {
        id: 'p1',
        name: 'David Kim',
        headline: 'Co-founder at FinTech Pro',
        matchReasons: ['Industry: Financial Tech', 'Seeking Co-founder', 'Stanford Alumni'],
    },
    {
        id: 'p2',
        name: 'Elena Rodriguez',
        headline: 'CEO @ HealthTrack AI',
        matchReasons: ['Complementary Skills: AI/ML', 'Proximity: 2km away'],
    },
    {
        id: 'p3',
        name: 'Marcus Johnson',
        headline: 'Angel Investor & Advisor',
        matchReasons: ['Investment focus matches your sector', 'Mutual connection: Sarah Chen'],
    },
];

export default function DashboardScreen() {
    const [profiles, setProfiles] = useState(MOCK_PROFILES);
    const { spendCoins, balance } = useWallet();
    const { showAlert } = useAlert();

    const handleSwipeLeft = () => {
        // Pass - Free action
        setProfiles(prev => prev.slice(1));
    };

    const handleSwipeRight = () => {
        // Connect - Costs 100 e-coins
        if (balance < 100) {
            showAlert('Not enough E-Coins', 'Connecting requires 100 E-Coins.');
            // Reset card? Simple mock just removes it but warns
            setProfiles(prev => prev.slice(1));
            return;
        }

        const success = spendCoins(100, 'Sent Match Invite');
        if (success) {
            showAlert('Invite Sent!', 'Deducted 100 e-coins from your wallet.');
        }
        setProfiles(prev => prev.slice(1));
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text variant="h2">Discover</Text>
                <View style={styles.balanceBadge}>
                    <Text variant="caption" color={Colors.primary}>💰 {balance} E-Coins</Text>
                </View>
            </View>

            <View style={styles.deckContainer}>
                {profiles.length > 0 ? (
                    // Render cards in reverse order so the first is on top
                    profiles.map((profile, i) => {
                        if (i === 0) {
                            return (
                                <SwipeCard
                                    key={profile.id}
                                    profile={profile}
                                    onSwipeLeft={handleSwipeLeft}
                                    onSwipeRight={handleSwipeRight}
                                />
                            );
                        }
                        // Background cards (mock rendering just to see stack)
                        return null;
                    }).reverse()
                ) : (
                    <Text variant="body" color={Colors.textMuted} align="center">
                        No more profiles nearby. Expand your radius using E-Coins!
                    </Text>
                )}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 16,
        paddingTop: 8,
    },
    balanceBadge: {
        backgroundColor: 'rgba(212, 175, 55, 0.1)',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: 'rgba(212, 175, 55, 0.3)',
    },
    deckContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
});
