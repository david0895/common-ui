import { default as React } from 'react';
import { AutocompleteProps as MuiAutocompleteProps } from '@mui/material';

export interface AutoCompleteOption {
    label: string;
    value: any;
    [key: string]: any;
}
export interface AutoCompleteProps<T> extends Omit<MuiAutocompleteProps<T, boolean, boolean, boolean>, 'renderInput' | 'options'> {
    options?: T[];
    label?: string;
    placeholder?: string;
    loading?: boolean;
    error?: boolean;
    helperText?: React.ReactNode;
    onLoadOptions?: (query: string) => void;
    getOptionLabel?: (option: T | string) => string;
}
export declare function AutoComplete<T extends AutoCompleteOption | string>(props: AutoCompleteProps<T>): import("react/jsx-runtime").JSX.Element;
