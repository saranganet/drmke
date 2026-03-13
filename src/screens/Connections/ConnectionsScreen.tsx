import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text } from '../../components/ui/Text';
import { Avatar } from '../../components/ui/Avatar';
import { Colors } from '../../theme/colors';

const MOCK_CONNECTIONS = [
    { id: '1', name: 'James Wilson', type: 'match', headline: 'CTO @ FinTech Pro' },
    { id: '2', name: 'Sarah Chen', type: 'received', headline: 'Founder at InnovateAI' },
    { id: '3', name: 'Michael Ross', type: 'sent', headline: 'VP Engineering' },
];

export default function ConnectionsScreen() {
    const matches = MOCK_CONNECTIONS.filter(c => c.type === 'match');
    const received = MOCK_CONNECTIONS.filter(c => c.type === 'received');

    const ConnectionGroup = ({ title, data }: { title: string, data: typeof MOCK_CONNECTIONS }) => (
        <View style={styles.group}>
            <Text variant="h3" style={styles.groupTitle}>{title} ({data.length})</Text>
            {data.map(conn => (
                <View key={conn.id} style={styles.connectionCard}>
                    <Avatar name={conn.name} size={48} />
                    <View style={styles.connInfo}>
                        <Text variant="body" weight="600">{conn.name}</Text>
                        <Text variant="caption">{conn.headline}</Text>
                    </View>
                </View>
            ))}
        </View>
    );

    return (
        <ScrollView style={styles.container} contentContainerStyle={{ padding: 16 }}>
            <ConnectionGroup title="Mutual Matches" data={matches} />
            <ConnectionGroup title="Received Invites" data={received} />
            <ConnectionGroup title="Sent Invites" data={MOCK_CONNECTIONS.filter(c => c.type === 'sent')} />
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    group: {
        marginBottom: 24,
    },
    groupTitle: {
        marginBottom: 12,
        color: Colors.primary,
    },
    connectionCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.surface,
        padding: 12,
        borderRadius: 12,
        marginBottom: 8,
    },
    connInfo: {
        marginLeft: 12,
        justifyContent: 'center',
    },
});
