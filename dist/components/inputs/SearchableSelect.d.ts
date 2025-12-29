import { default as React } from 'react';

export interface SearchableSelectOption {
    label: string;
    value: string | number;
}
export interface SearchableSelectProps {
    options: SearchableSelectOption[];
    value: string | number | (string | number)[] | null;
    onChange: (value: any) => void;
    placeholder?: string;
    searchPlaceholder?: string;
    allOptionLabel?: string;
    width?: number | string;
    disabled?: boolean;
    multiple?: boolean;
}
export declare const SearchableSelect: React.FC<SearchableSelectProps>;
