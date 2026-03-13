import React, { useState } from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { Text } from '../../components/ui/Text';
import { Button } from '../../components/ui/Button';
import { Colors } from '../../theme/colors';
import { useWallet } from '../../context/WalletContext';
import { useAlert } from '../../context/AlertContext';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const PACKAGES = [
    { id: '1', coins: 500, price: '₹500', base: 500 },
    { id: '2', coins: 1200, price: '₹1,000', base: 1000, bonus: 200 },
    { id: '3', coins: 3000, price: '₹2,000', base: 2000, bonus: 1000 },
];

export default function WalletScreen() {
    const { balance, transactions, addCoins } = useWallet();
    const { showAlert } = useAlert();

    const handlePurchase = (pkg: typeof PACKAGES[0]) => {
        showAlert(
            'Confirm Purchase',
            `Buy ${pkg.coins} E-Coins for ${pkg.price}?`,
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Buy',
                    onPress: () => {
                        addCoins(pkg.coins, `Purchased ${pkg.coins} Coins Package`);
                        showAlert('Success', 'Coins added to your wallet!');
                    }
                },
            ]
        );
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text variant="body" color={Colors.textMuted}>Total Balance</Text>
                <Text variant="h1" color={Colors.primary} style={{ marginTop: 8 }}>{balance}</Text>
                <Text variant="caption" color={Colors.textMuted}>E-Coins</Text>
            </View>

            <Text variant="h3" style={styles.sectionTitle}>Buy E-Coins</Text>
            <View style={styles.packagesContainer}>
                {PACKAGES.map(pkg => (
                    <View key={pkg.id} style={styles.packageCard}>
                        <View>
                            <Text variant="h2" color={Colors.primary}>{pkg.coins}</Text>
                            {pkg.bonus && <Text variant="caption" color={Colors.success}>+{pkg.bonus} Bonus</Text>}
                        </View>
                        <Button
                            title={pkg.price}
                            onPress={() => handlePurchase(pkg)}
                            variant="outline"
                            style={{ width: 100 }}
                        />
                    </View>
                ))}
            </View>

            <Text variant="h3" style={styles.sectionTitle}>Recent Transactions</Text>
            <FlatList
                data={transactions}
                keyExtractor={item => item.id}
                renderItem={({ item }) => (
                    <View style={styles.transactionItem}>
                        <View style={styles.txIcon}>
                            <MaterialCommunityIcons
                                name={item.type === 'earn' ? 'arrow-down-circle' : 'arrow-up-circle'}
                                size={24}
                                color={item.type === 'earn' ? Colors.success : Colors.error}
                            />
                        </View>
                        <View style={styles.txDetails}>
                            <Text variant="body">{item.description}</Text>
                            <Text variant="caption">{item.timestamp.toLocaleDateString()}</Text>
                        </View>
                        <Text variant="h3" color={item.type === 'earn' ? Colors.success : Colors.text}>
                            {item.type === 'earn' ? '+' : '-'}{item.amount}
                        </Text>
                    </View>
                )}
                contentContainerStyle={{ paddingBottom: 24 }}
                showsVerticalScrollIndicator={false}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
        padding: 16,
    },
    header: {
        alignItems: 'center',
        paddingVertical: 32,
        backgroundColor: Colors.surface,
        borderRadius: 24,
        marginBottom: 24,
        borderWidth: 1,
        borderColor: Colors.border,
    },
    sectionTitle: {
        marginBottom: 16,
        marginTop: 8,
    },
    packagesContainer: {
        gap: 12,
        marginBottom: 32,
    },
    packageCard: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: Colors.surface,
        padding: 16,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: 'rgba(212, 175, 55, 0.2)',
    },
    transactionItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: Colors.border,
    },
    txIcon: {
        marginRight: 16,
    },
    txDetails: {
        flex: 1,
    },
});
