import React, { useState } from 'react';
import { View, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { Text } from '../../components/ui/Text';
import { Button } from '../../components/ui/Button';
import { TextInput } from '../../components/ui/TextInput';
import { Colors } from '../../theme/colors';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useAlert } from '../../context/AlertContext';

export default function LandingScreen() {
    const navigation = useNavigation<NativeStackNavigationProp<any>>();
    const [code, setCode] = useState('');
    const [error, setError] = useState('');
    const { showAlert } = useAlert();

    const handleContinue = () => {
        if (code.trim().length < 5) {
            setError('Please enter a valid referral code');
            return;
        }
        setError('');
        navigation.navigate('Onboarding');
    };

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
            <View style={styles.content}>
                <Text variant="h1" align="center" style={styles.title}>entrepreneurs.co.in</Text>
                <Text variant="body" align="center" style={styles.subtitle}>
                    Exclusive, referral-only professional networking platform for founders and business leaders.
                </Text>

                <View style={styles.form}>
                    <TextInput
                        placeholder="Enter Referral Code"
                        value={code}
                        onChangeText={(text) => {
                            setCode(text);
                            setError('');
                        }}
                        error={error}
                        autoCapitalize="characters"
                    />
                    <Button
                        title="Continue"
                        onPress={handleContinue}
                        disabled={!code.trim()}
                    />
                </View>

                <View style={styles.footer}>
                    <Text variant="caption" align="center">Don't have a code?</Text>
                    <Button
                        title="Apply for Access"
                        variant="outline"
                        onPress={() => showAlert('Request Access', 'Join our waitlist.')}
                    />
                </View>
            </View>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    content: {
        flex: 1,
        justifyContent: 'center',
        padding: 24,
    },
    title: {
        marginBottom: 16,
        color: Colors.primary,
    },
    subtitle: {
        marginBottom: 48,
        color: Colors.textMuted,
    },
    form: {
        gap: 8,
        marginBottom: 32,
    },
    footer: {
        gap: 16,
        marginTop: 32,
    },
});
