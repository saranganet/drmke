import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ActivityIndicator } from 'react-native';
import { Text } from '../../components/ui/Text';
import { Button } from '../../components/ui/Button';
import { Colors } from '../../theme/colors';
import { useAuth } from '../../context/AuthContext';
import { useWallet } from '../../context/WalletContext';
import { useAlert } from '../../context/AlertContext';

export default function OnboardingScreen() {
    const { signIn, isLoading } = useAuth();
    const { addCoins } = useWallet();
    const [step, setStep] = useState(1);
    const { showAlert } = useAlert();

    useEffect(() => {
        if (step === 2) {
            setTimeout(() => {
                setStep(3); // Profile loaded
            }, 1500);
        }
    }, [step]);

    const requestLocationPermissions = () => {
        showAlert(
            'Location Access Required',
            'We need your location to show entrepreneurs nearby (5km radius).',
            [
                { text: 'Allow', onPress: () => setStep(2) },
            ]
        );
    };

    const handleFinish = async () => {
        addCoins(10000, 'Welcome Signup Bonus');
        await signIn('VALID_CODE');
    };

    return (
        <View style={styles.container}>
            {step === 1 && (
                <>
                    <Text variant="h2" align="center" style={styles.title}>Welcome to the Network</Text>
                    <Text variant="body" align="center" style={styles.subtitle}>
                        Before we set up your profile, we need access to your location for proximity matching.
                    </Text>
                    <Button title="Enable Location Services" onPress={requestLocationPermissions} />
                </>
            )}

            {step === 2 && (
                <View style={styles.loadingContainer}>
                    <ActivityIndicator size="large" color={Colors.primary} />
                    <Text align="center" style={{ marginTop: 16 }}>Importing LinkedIn Profile...</Text>
                </View>
            )}

            {step === 3 && (
                <>
                    <Text variant="h2" align="center" style={[styles.title, { color: Colors.primary }]}>
                        Profile Setup Complete!
                    </Text>
                    <Text variant="body" align="center" style={styles.subtitle}>
                        Your LinkedIn data has been imported.
                    </Text>

                    <View style={styles.bonusBox}>
                        <Text variant="h3" color={Colors.surface} align="center">+10,000 E-Coins</Text>
                        <Text variant="caption" color={Colors.border} align="center">Welcome Bonus Granted</Text>
                    </View>

                    <Button
                        title="Start Networking"
                        onPress={handleFinish}
                        disabled={isLoading}
                    />
                </>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
        justifyContent: 'center',
        padding: 24,
    },
    title: {
        marginBottom: 16,
    },
    subtitle: {
        color: Colors.textMuted,
        marginBottom: 48,
    },
    loadingContainer: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    bonusBox: {
        backgroundColor: Colors.primary,
        padding: 24,
        borderRadius: 16,
        marginBottom: 48,
    },
});
