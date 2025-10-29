export interface TextInputProps {
    onTextChange: (text: string) => void;
    placeholder?: string;
    initalValue?: string;
}

export interface TextStats {
    characterCount: number;
    wordCount: number;
    readingTime: number; //in minutes
}

export interface StatsDisplayProps {
    stats: TextStats;
    showReadingTime?: boolean;
    children: React.ReactNode;
    minWords?: number;
    maxWords?: number;
}

export interface CharacterCounterProps {
    minWords?: number;
    maxWords?: number;
    targetReadingTime?: number;
}