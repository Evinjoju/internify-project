export interface Course {
    _id: string;
    name: string;
    code: string;
}

export interface Domain {
    _id: string;
    name: string;
    description?: string;
    isActive: boolean;
    courses?: Course[];
    createdAt: string;
    updatedAt: string;
}

export interface Internship {
    _id: string;
    title: string;
    description: string;
    durationInDays: number;
    pricing: number;
    category: string;
    createdAt: string;
}

const BASE_URL = '/api';

export const fetchDomains = async (): Promise<Domain[]> => {
    try {
        const response = await fetch(`${BASE_URL}/domains`);
        const data = await response.json();
        if (data && Array.isArray(data.data)) {
            return data.data;
        }
        return Array.isArray(data) ? data : [];
    } catch (error) {
        console.error('Error fetching domains:', error);
        return [];
    }
};

export const fetchInternships = async (streamId?: string): Promise<Internship[]> => {
    try {
        const query = streamId ? `?streamId=${streamId}&page=1&limit=20&sort=-createdAt` : '?page=1&limit=10&sort=-createdAt';
        const response = await fetch(`${BASE_URL}/internships${query}`);
        const data = await response.json();
        
        if (data && Array.isArray(data.data)) return data.data;
        if (data && Array.isArray(data.results)) return data.results;
        return Array.isArray(data) ? data : [];
    } catch (error) {
        console.error('Error fetching internships:', error);
        return [];
    }
};
