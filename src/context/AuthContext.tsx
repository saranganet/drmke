import React, { createContext, useContext, useState, ReactNode } from 'react';

// Mock user properties based on PRD
export interface User {
    id: string;
    name: string;
    headline: string;
    company: string;
    bio: string;
    skills: string[];
    experience: string;
    education: string;
    isVerified: boolean;
    avatarUrl?: string; // Optional, fallback to initials
}

interface AuthContextType {
    user: User | null;
    isAuthenticated: boolean;
    signIn: (referralCode: string) => Promise<void>;
    signOut: () => void;
    isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const signIn = async (referralCode: string) => {
        setIsLoading(true);
        // Simulate network delay and LinkedIn-style auth
        await new Promise((resolve) => setTimeout(resolve, 800));
        setUser({
            id: 'usr_1',
            name: 'Sarah Chen',
            headline: 'Founder & CEO at InnovateAI',
            company: 'InnovateAI',
            bio: 'Building the next generation of predictive AI for enterprise. Previously at Stripe and Google.',
            skills: ['Product Strategy', 'AI/ML', 'Go-to-Market', 'Fundraising'],
            experience: '10+ years in tech',
            education: 'Stanford University (MBA)',
            isVerified: true,
        });
        setIsLoading(false);
    };

    const signOut = () => {
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{
            user,
            isAuthenticated: !!user,
            signIn,
            signOut,
            isLoading,
        }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
