import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Modal, View, StyleSheet, TouchableOpacity, TouchableWithoutFeedback, Animated } from 'react-native';
import { Text } from '../components/ui/Text';
import { Colors } from '../theme/colors';

interface AlertButton {
    text: string;
    onPress?: () => void;
    style?: 'default' | 'cancel' | 'destructive';
}

interface AlertOptions {
    title: string;
    message?: string;
    buttons?: AlertButton[];
}

interface AlertContextType {
    showAlert: (title: string, message?: string, buttons?: AlertButton[]) => void;
    hideAlert: () => void;
}

const AlertContext = createContext<AlertContextType | undefined>(undefined);

export const AlertProvider = ({ children }: { children: ReactNode }) => {
    const [isVisible, setIsVisible] = useState(false);
    const [options, setOptions] = useState<AlertOptions | null>(null);
    const [opacity] = useState(new Animated.Value(0));

    const showAlert = (title: string, message?: string, buttons?: AlertButton[]) => {
        setOptions({
            title,
            message,
            buttons: buttons || [{ text: 'OK', onPress: () => hideAlert() }],
        });
        setIsVisible(true);
        Animated.timing(opacity, {
            toValue: 1,
            duration: 200,
            useNativeDriver: true,
        }).start();
    };

    const hideAlert = () => {
        Animated.timing(opacity, {
            toValue: 0,
            duration: 200,
            useNativeDriver: true,
        }).start(() => {
            setIsVisible(false);
            setOptions(null);
        });
    };

    const handleButtonPress = (button: AlertButton) => {
        hideAlert();
        if (button.onPress) {
            // Slight delay to allow animation to start before executing action
            setTimeout(() => {
                button.onPress!();
            }, 100);
        }
    };

    return (
        <AlertContext.Provider value={{ showAlert, hideAlert }}>
            {children}

            {isVisible && options && (
                <Modal transparent animationType="none" visible={isVisible}>
                    <TouchableWithoutFeedback onPress={hideAlert}>
                        <Animated.View style={[styles.overlay, { opacity }]}>
                            <TouchableWithoutFeedback>
                                <View style={styles.alertBox}>
                                    <Text variant="h3" style={styles.title} align="center">
                                        {options.title}
                                    </Text>

                                    {options.message && (
                                        <Text variant="body" color={Colors.textMuted} style={styles.message} align="center">
                                            {options.message}
                                        </Text>
                                    )}

                                    <View style={styles.buttonContainer}>
                                        {options.buttons!.map((btn, index) => {
                                            const isPrimary = btn.style !== 'cancel' && btn.style !== 'destructive';
                                            const isDestructive = btn.style === 'destructive';

                                            return (
                                                <TouchableOpacity
                                                    key={index}
                                                    style={[
                                                        styles.button,
                                                        isPrimary ? styles.primaryButton : styles.secondaryButton,
                                                        index > 0 && { marginTop: 8 }
                                                    ]}
                                                    onPress={() => handleButtonPress(btn)}
                                                >
                                                    <Text
                                                        variant="body"
                                                        weight="600"
                                                        color={
                                                            isPrimary ? Colors.background :
                                                                isDestructive ? Colors.error : Colors.text
                                                        }
                                                    >
                                                        {btn.text}
                                                    </Text>
                                                </TouchableOpacity>
                                            );
                                        })}
                                    </View>
                                </View>
                            </TouchableWithoutFeedback>
                        </Animated.View>
                    </TouchableWithoutFeedback>
                </Modal>
            )}
        </AlertContext.Provider>
    );
};

export const useAlert = () => {
    const context = useContext(AlertContext);
    if (!context) throw new Error('useAlert must be used within AlertProvider');
    return context;
};

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.75)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 24,
    },
    alertBox: {
        backgroundColor: Colors.surface,
        width: '100%',
        maxWidth: 340,
        borderRadius: 24,
        padding: 24,
        borderWidth: 1,
        borderColor: Colors.border,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.3,
        shadowRadius: 20,
        elevation: 10,
    },
    title: {
        marginBottom: 8,
    },
    message: {
        marginBottom: 24,
    },
    buttonContainer: {
        width: '100%',
    },
    button: {
        paddingVertical: 14,
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
    },
    primaryButton: {
        backgroundColor: Colors.primary,
    },
    secondaryButton: {
        backgroundColor: 'transparent',
    },
});
