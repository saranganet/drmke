import React from 'react';
import { View, StyleSheet, ScrollView, Share } from 'react-native';
import { Text } from '../../components/ui/Text';
import { Button } from '../../components/ui/Button';
import { Colors } from '../../theme/colors';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAlert } from '../../context/AlertContext';

export default function ReferralScreen() {
    const referralCode = 'ENTREP-10K-BONUS';
    const { showAlert } = useAlert();

    const handleShare = async () => {
        try {
            await Share.share({
                message: `Join entrepreneurs.co.in! Use my invite code ${referralCode} to skip the waitlist and get 10,000 E-Coins bonus.`,
            });
        } catch (error) {
            showAlert('Error', 'Could not share code');
        }
    };

    return (
        <ScrollView style={styles.container} contentContainerStyle={{ padding: 16 }}>
            <View style={styles.heroCard}>
                <MaterialCommunityIcons name="star-shooting" size={48} color={Colors.surface} />
                <Text variant="h2" color={Colors.surface} style={{ marginTop: 16 }}>Invite & Earn</Text>
                <Text variant="body" color={Colors.surface} align="center" style={{ marginTop: 8 }}>
                    Give 10,000 E-Coins, Get 1,000 E-Coins when they join.
                </Text>
            </View>

            <View style={styles.section}>
                <Text variant="h3" style={styles.sectionTitle}>Your Invite Code</Text>
                <View style={styles.codeContainer}>
                    <Text variant="h2" color={Colors.primary} style={{ letterSpacing: 2 }}>{referralCode}</Text>
                </View>
                <Button title="Share Code" onPress={handleShare} />
            </View>

            <View style={styles.section}>
                <Text variant="h3" style={styles.sectionTitle}>Referral Stats</Text>
                <View style={styles.statsRow}>
                    <View style={styles.statBox}>
                        <Text variant="h2" color={Colors.success}>3</Text>
                        <Text variant="caption">Joined</Text>
                    </View>
                    <View style={styles.statBox}>
                        <Text variant="h2" color={Colors.primary}>3,000</Text>
                        <Text variant="caption">Earned</Text>
                    </View>
                    <View style={styles.statBox}>
                        <Text variant="h2" color={Colors.textMuted}>1</Text>
                        <Text variant="caption">Pending</Text>
                    </View>
                </View>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    heroCard: {
        backgroundColor: Colors.primary,
        padding: 32,
        borderRadius: 24,
        alignItems: 'center',
        marginBottom: 24,
    },
    section: {
        marginBottom: 32,
    },
    sectionTitle: {
        marginBottom: 16,
    },
    codeContainer: {
        backgroundColor: Colors.surface,
        padding: 24,
        borderRadius: 16,
        alignItems: 'center',
        borderWidth: 2,
        borderColor: 'rgba(212, 175, 55, 0.3)',
        borderStyle: 'dashed',
        marginBottom: 16,
    },
    statsRow: {
        flexDirection: 'row',
        gap: 12,
    },
    statBox: {
        flex: 1,
        backgroundColor: Colors.surface,
        padding: 16,
        borderRadius: 16,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: Colors.border,
    },
});
