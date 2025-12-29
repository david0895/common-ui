import React from 'react';
import { Autocomplete as MuiAutocomplete, TextField, CircularProgress, AutocompleteProps as MuiAutocompleteProps } from '@mui/material';
import { styled } from '@mui/material/styles';

// Generic interface for options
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
    // Callback to load options asynchronously if needed
    onLoadOptions?: (query: string) => void;
    // Simplify options passing if standard label/value structure
    getOptionLabel?: (option: T | string) => string;
}

const StyledAutocomplete = styled(MuiAutocomplete)(() => ({
    '& .MuiOutlinedInput-root': {
        padding: '2px 8px !important',
        borderRadius: '8px', // Rounded corners
        backgroundColor: '#fff',
        '& legend': { display: 'none' }, // Similar to TextField style
        '& fieldset': {
            top: 0,
        },
    },
    '& .MuiAutocomplete-input': {
        padding: '7.5px 4px 7.5px 6px !important',
        fontSize: 14,
    },
    // Custom popup style could go here
})) as typeof MuiAutocomplete;

export function AutoComplete<T extends AutoCompleteOption | string>(props: AutoCompleteProps<T>) {
    const {
        options = [],
        label,
        placeholder,
        loading,
        error,
        helperText,
        ...rest
    } = props;

    // Use standard getOptionLabel or fallback
    const getOptionLabel = rest.getOptionLabel || ((option: T | string) => {
        if (typeof option === 'string') return option;
        return (option as AutoCompleteOption).label || String(option);
    });

    return (
        <StyledAutocomplete
            options={options}
            loading={loading}
            getOptionLabel={getOptionLabel}
            popupIcon={<i className="fas fa-chevron-down" style={{ fontSize: 14, color: '#999' }} />}
            clearIcon={<i className="fas fa-times" style={{ fontSize: 14, color: '#999' }} />}
            renderInput={(params) => (
                <TextField
                    {...params}
                    label={label}
                    placeholder={placeholder}
                    error={error}
                    helperText={helperText}
                    fullWidth
                    // Use standard outlined styling from our theme
                    variant="outlined"
                    InputProps={{
                        ...params.InputProps,
                        endAdornment: (
                            <React.Fragment>
                                {loading ? <CircularProgress color="inherit" size={20} /> : null}
                                {params.InputProps.endAdornment}
                            </React.Fragment>
                        ),
                    }}
                />
            )}
            {...rest}
        />
    );
}
