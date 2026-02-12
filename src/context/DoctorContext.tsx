import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Doctor } from '../types/types';
import { fetchDoctors } from '../services/api.service';

interface DoctorContextType {
    doctors: Doctor[];
    loading: boolean;
    error: string | null;
    refetch: () => void;
}

const DoctorContext = createContext<DoctorContextType | undefined>(undefined);

const FETCH_TIMEOUT_MS = 10000;

export const DoctorProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [doctors, setDoctors] = useState<Doctor[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const loadDoctors = async () => {
        try {
            setLoading(true);
            setError(null);
            
            // Implement request timeout to prevent hanging
            const timeoutPromise = new Promise<never>((_, reject) =>
                setTimeout(() => reject(new Error('Request timeout')), FETCH_TIMEOUT_MS)
            );
            
            const data = await Promise.race([fetchDoctors(), timeoutPromise]);
            setDoctors(data);
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'An error occurred';
            setError(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadDoctors();
    }, []);

    return (
        <DoctorContext.Provider
            value={{
                doctors,
                loading,
                error,
                refetch: loadDoctors,
            }}
        >
            {children}
        </DoctorContext.Provider>
    );
};

export const useDoctors = () => {
    const context = useContext(DoctorContext);
    if (context === undefined) {
        throw new Error('useDoctors must be used within a DoctorProvider');
    }
    return context;
};
