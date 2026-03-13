import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface Transaction {
    id: string;
    amount: number;
    type: 'earn' | 'spend';
    description: string;
    timestamp: Date;
}

interface WalletContextType {
    balance: number;
    transactions: Transaction[];
    addCoins: (amount: number, description: string) => void;
    spendCoins: (amount: number, description: string) => boolean;
}

const WalletContext = createContext<WalletContextType | undefined>(undefined);

export const WalletProvider = ({ children }: { children: ReactNode }) => {
    // Start with 0. The onboarding flow will grant the 10,000 welcome bonus.
    const [balance, setBalance] = useState<number>(0);
    const [transactions, setTransactions] = useState<Transaction[]>([]);

    const addCoins = (amount: number, description: string) => {
        setBalance(prev => prev + amount);
        setTransactions(prev => [{
            id: Math.random().toString(36).substr(2, 9),
            amount,
            type: 'earn',
            description,
            timestamp: new Date(),
        }, ...prev]);
    };

    const spendCoins = (amount: number, description: string): boolean => {
        if (balance >= amount) {
            setBalance(prev => prev - amount);
            setTransactions(prev => [{
                id: Math.random().toString(36).substr(2, 9),
                amount,
                type: 'spend',
                description,
                timestamp: new Date(),
            }, ...prev]);
            return true;
        }
        return false;
    };

    return (
        <WalletContext.Provider value={{
            balance,
            transactions,
            addCoins,
            spendCoins,
        }}>
            {children}
        </WalletContext.Provider>
    );
};

export const useWallet = () => {
    const context = useContext(WalletContext);
    if (context === undefined) {
        throw new Error('useWallet must be used within a WalletProvider');
    }
    return context;
};
