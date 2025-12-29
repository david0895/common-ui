import React, { useEffect, useState } from 'react';
import { TextField as MuiTextField, InputAdornment, TextFieldProps as MuiTextFieldProps } from '@mui/material';
import { getIn } from 'formik';
import { FieldGeneral } from '../../types';

// Utility for formatting (can be moved to utils later)
const formatMoney = (value: string | number) => {
    if (!value) return '';
    return String(value).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
};

const checkInputNumber = (value: string) => {
    if (!value) return null;
    return /^[0-9]*$/.test(value) ? value : null;
};

export type TextFieldProps<T = any> = FieldGeneral<T> & Omit<MuiTextFieldProps, 'name' | 'onChange' | 'onBlur'>;

export const TextField = <T extends { [key: string]: any }>(props: TextFieldProps<T>) => {
    const {
        formik,
        label,
        name,
        required = false,
        disabled = false,
        nameObject,
        InputProps,
        placeholder,
        type = 'text',
        handleBlur,
        unit,
        subName,
        max, // maxLength
        ...rest
    } = props;

    const nameAs = String(name || '');
    const [value, setValue] = useState<string>('');

    const getValue = () => {
        if (subName && formik?.values?.[nameAs]) {
            return formik?.values[nameAs][subName];
        }
        if (nameObject) {
            const parts = nameObject.split('.');
            if (parts.length > 1) {
                return formik?.values?.[parts[0]]?.[parts[1]];
            }
            return formik?.values?.[nameObject];
        }
        return formik?.values?.[nameAs];
    };

    const renderValue = () => {
        const val = getValue();
        if (val !== undefined && val !== null) {
            if (type === 'currency') {
                setValue(formatMoney(`${val}`));
            } else {
                setValue(`${val}`);
            }
        } else {
            setValue('');
        }
    };

    useEffect(() => {
        if (formik) {
            renderValue();
        }
    }, [formik?.values, nameAs, nameObject, subName, type]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        let inputVal = e.target.value;

        if (type === 'number') {
            const checked = checkInputNumber(inputVal);
            // logic: if checked is null (invalid), keep old value? 
            // Original code: inputVal = checked || inputVal === '' ? inputVal : value;
            if (checked === null && inputVal !== '') {
                inputVal = value;
            }
        }

        if (subName) {
            formik?.setFieldValue?.(`${nameAs}.${subName}`, inputVal);
        } else if (nameObject) {
            formik?.setFieldValue?.(nameObject, inputVal);
        } else if (nameAs) {
            formik?.setFieldValue?.(nameAs, inputVal);
        }

        setValue(inputVal);
    };

    const isError = Boolean(
        getIn(formik?.errors, nameObject ?? (subName ? `${nameAs}.${subName}` : nameAs))
    );
    const errorMessage = getIn(formik?.errors, nameObject ?? (subName ? `${nameAs}.${subName}` : nameAs));

    return (
        <MuiTextField
            fullWidth
            placeholder={placeholder}
            required={required}
            label={label}
            disabled={disabled}
            variant="outlined" // Enforce outlined for modern UI
            type={type === 'password' ? 'password' : 'text'} // 'number' handled custom, 'currency' handled custom
            name={nameObject ?? (subName ? `${nameAs}.${subName}` : nameAs)}
            value={value}
            onChange={handleChange}
            error={isError}
            helperText={isError ? String(errorMessage) : undefined}
            autoComplete={type === 'password' ? 'new-password' : 'off'}
            onBlur={(e) => handleBlur?.(e.target.value)}
            slotProps={{
                htmlInput: {
                    maxLength: max
                },
                input: {
                    endAdornment: unit ? (
                        <InputAdornment position="end">
                            <span style={{ fontSize: 13, color: '#999', userSelect: 'none' }}>
                                {unit}
                            </span>
                        </InputAdornment>
                    ) : null,
                    sx: {
                        fontSize: 14,
                        borderRadius: '8px', // Rounded corners (8px)
                        '&.Mui-disabled': {
                            backgroundColor: '#f5f5f5',
                            color: '#888',
                        },
                        // Override height for compact look if needed, but standard outlined is okay.
                    },
                    ...InputProps
                },
                inputLabel: {
                    sx: {
                        fontSize: 14,
                        color: '#414651'
                    }
                }
            }}
            {...rest}
        />
    );
};
