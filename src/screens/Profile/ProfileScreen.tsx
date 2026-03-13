import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text } from '../../components/ui/Text';
import { Button } from '../../components/ui/Button';
import { Avatar } from '../../components/ui/Avatar';
import { Colors } from '../../theme/colors';
import { useAuth } from '../../context/AuthContext';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

export default function ProfileScreen() {
    const { user, signOut } = useAuth();
    const navigation = useNavigation<NativeStackNavigationProp<any>>();

    if (!user) return null;

    return (
        <ScrollView style={styles.container} contentContainerStyle={{ padding: 16 }}>
            <View style={styles.header}>
                <Avatar name={user.name} url={user.avatarUrl} size={100} />
                <View style={styles.nameRow}>
                    <Text variant="h2">{user.name}</Text>
                    {user.isVerified && (
                        <MaterialCommunityIcons name="check-decagram" size={24} color={Colors.primary} style={{ marginLeft: 8 }} />
                    )}
                </View>
                <Text variant="body" color={Colors.textMuted} align="center" style={{ marginTop: 4 }}>
                    {user.headline}
                </Text>
            </View>

            <View style={styles.card}>
                <Text variant="h3" style={styles.cardTitle}>About</Text>
                <Text variant="body">{user.bio}</Text>
            </View>

            <View style={styles.card}>
                <Text variant="h3" style={styles.cardTitle}>Experience</Text>
                <Text variant="body">{user.experience}</Text>
                <Text variant="caption" color={Colors.textMuted}>{user.company}</Text>
            </View>

            <View style={styles.card}>
                <Text variant="h3" style={styles.cardTitle}>Education</Text>
                <Text variant="body">{user.education}</Text>
            </View>

            <View style={styles.card}>
                <Text variant="h3" style={styles.cardTitle}>Skills</Text>
                <View style={styles.skillsContainer}>
                    {user.skills.map((skill, idx) => (
                        <View key={idx} style={styles.skillBadge}>
                            <Text variant="caption" color={Colors.primary}>{skill}</Text>
                        </View>
                    ))}
                </View>
            </View>

            <Button title="Refer & Earn" onPress={() => navigation.navigate('Referrals')} />
            <Button title="Edit Profile" variant="secondary" onPress={() => { }} />
            <Button title="Sign Out" variant="outline" onPress={signOut} style={{ marginTop: 24, borderColor: Colors.error }} />
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    header: {
        alignItems: 'center',
        marginBottom: 24,
        paddingTop: 16,
    },
    nameRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 16,
    },
    card: {
        backgroundColor: Colors.surface,
        padding: 16,
        borderRadius: 16,
        marginBottom: 16,
    },
    cardTitle: {
        color: Colors.primary,
        marginBottom: 8,
    },
    skillsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },
    skillBadge: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        backgroundColor: 'rgba(245, 158, 11, 0.1)',
        borderRadius: 16,
        borderWidth: 1,
        borderColor: 'rgba(245, 158, 11, 0.3)',
    },
});
