import React, { useState, useEffect } from 'react';
import { View, StyleSheet, FlatList, KeyboardAvoidingView, Platform, SafeAreaView } from 'react-native';
import { Text } from '../../components/ui/Text';
import { TextInput } from '../../components/ui/TextInput';
import { Button } from '../../components/ui/Button';
import { Colors } from '../../theme/colors';
import { useRoute, useNavigation } from '@react-navigation/native';

interface Message {
    id: string;
    text: string;
    isMine: boolean;
}

export default function ChatScreen() {
    const route = useRoute<any>();
    const navigation = useNavigation();
    const [messages, setMessages] = useState<Message[]>([
        { id: '1', text: 'Hi! I saw we matched. I am building a fintech startup too.', isMine: false },
        { id: '2', text: 'Hey! Nice to connect. Would love to hear more about it.', isMine: true },
        { id: '3', text: 'Looking forward to our call!', isMine: false },
    ]);
    const [input, setInput] = useState('');

    useEffect(() => {
        if (route.params?.name) {
            navigation.setOptions({ headerTitle: route.params.name });
        }
    }, [route.params]);

    const handleSend = () => {
        if (!input.trim()) return;
        setMessages(prev => [...prev, {
            id: Date.now().toString(),
            text: input.trim(),
            isMine: true,
        }]);
        setInput('');
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <KeyboardAvoidingView
                style={styles.container}
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
            >
                <FlatList
                    data={messages}
                    keyExtractor={item => item.id}
                    contentContainerStyle={styles.messageList}
                    renderItem={({ item }) => (
                        <View style={[
                            styles.messageBubble,
                            item.isMine ? styles.myMessage : styles.theirMessage
                        ]}>
                            <Text variant="body" color={item.isMine ? Colors.background : Colors.text}>
                                {item.text}
                            </Text>
                        </View>
                    )}
                />
                <View style={styles.inputContainer}>
                    <View style={{ flex: 1, marginRight: 12 }}>
                        <TextInput
                            placeholder="Type a message..."
                            value={input}
                            onChangeText={setInput}
                        />
                    </View>
                    <Button title="Send" onPress={handleSend} disabled={!input.trim()} />
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    container: {
        flex: 1,
    },
    messageList: {
        padding: 16,
        gap: 12,
    },
    messageBubble: {
        maxWidth: '80%',
        padding: 12,
        borderRadius: 16,
    },
    myMessage: {
        alignSelf: 'flex-end',
        backgroundColor: Colors.primary,
        borderBottomRightRadius: 4,
    },
    theirMessage: {
        alignSelf: 'flex-start',
        backgroundColor: Colors.surface,
        borderBottomLeftRadius: 4,
    },
    inputContainer: {
        flexDirection: 'row',
        padding: 16,
        paddingTop: 8,
        borderTopWidth: 1,
        borderTopColor: Colors.border,
        alignItems: 'center',
        backgroundColor: Colors.background,
    },
});
