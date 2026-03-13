import React from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { Text } from '../../components/ui/Text';
import { Avatar } from '../../components/ui/Avatar';
import { Colors } from '../../theme/colors';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

const MOCK_CHATS = [
    { id: '1', name: 'James Wilson', lastMessage: 'Looking forward to our call!', time: '10:30 AM', unread: 2 },
    { id: '2', name: 'Elena Rodriguez', lastMessage: 'The AI integration looks solid.', time: 'Yesterday', unread: 0 },
];

export default function MessagesListScreen() {
    const navigation = useNavigation<NativeStackNavigationProp<any>>();

    return (
        <View style={styles.container}>
            <FlatList
                data={MOCK_CHATS}
                keyExtractor={item => item.id}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        style={styles.chatItem}
                        onPress={() => navigation.navigate('Chat', { chatId: item.id, name: item.name })}
                    >
                        <Avatar name={item.name} size={56} />
                        <View style={styles.chatInfo}>
                            <View style={styles.chatHeader}>
                                <Text variant="h3">{item.name}</Text>
                                <Text variant="caption">{item.time}</Text>
                            </View>
                            <View style={styles.chatFooter}>
                                <Text
                                    variant="body"
                                    color={item.unread ? Colors.text : Colors.textMuted}
                                    numberOfLines={1}
                                    style={{ flex: 1, marginRight: 16 }}
                                >
                                    {item.lastMessage}
                                </Text>
                                {item.unread > 0 && (
                                    <View style={styles.unreadBadge}>
                                        <Text variant="caption" color={Colors.background} weight="bold">{item.unread}</Text>
                                    </View>
                                )}
                            </View>
                        </View>
                    </TouchableOpacity>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    chatItem: {
        flexDirection: 'row',
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: Colors.border,
    },
    chatInfo: {
        flex: 1,
        marginLeft: 16,
        justifyContent: 'center',
    },
    chatHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 4,
    },
    chatFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    unreadBadge: {
        backgroundColor: Colors.primary,
        borderRadius: 12,
        minWidth: 24,
        height: 24,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 8,
    },
});
