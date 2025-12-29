import React from 'react';
import { NativeSelect as MuiNativeSelect, InputBase, InputLabel, FormHelperText, FormControl } from '@mui/material';
import { getIn } from 'formik';
import { FieldGeneral } from '../../types';

export type SelectProps<T = any> = FieldGeneral<T>;

export const Select = <T extends { [key: string]: any }>(props: SelectProps<T>) => {
    const {
        formik,
        name,
        label,
        required,
        disabled = false,
        options,
        fieldString,
        fieldValue,
        type,
        nameObject,
        handleChangeOveride, // Keeping typo for compatibility if needed, or fix?
    } = props;

    const nameAs = String(name || '');
    const defaultTitle = 'title';
    const defaultValue = 'value';

    const getVal = () => {
        if (nameObject && formik?.values) {
            const parts = nameObject.split('.');
            return formik.values[parts[0]]?.[parts[1]];
        }
        return formik?.values?.[nameAs];
    };

    const val = getVal();
    // Logic: original uses native select, strings.
    const displayValue = val !== undefined && val !== null ? String(val) : '';

    const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        if (handleChangeOveride) {
            handleChangeOveride(e);
            return;
        }
        const raw = e.target.value;
        const val = (raw === 'null' || raw === '0') ? null : raw;

        const finalVal = type === 'number' ? Number(val) : val;

        if (nameObject) {
            formik?.setFieldValue?.(nameObject, finalVal);
        } else {
            formik?.setFieldValue?.(nameAs, finalVal);
        }
    };

    const isError = Boolean(getIn(formik?.errors, nameObject || nameAs));
    const errorMessage = getIn(formik?.errors, nameObject || nameAs);

    return (
        <FormControl fullWidth error={isError} disabled={disabled} required={required} variant="outlined">
            {label && (
                <InputLabel sx={{ fontSize: 14, color: '#414651', backgroundColor: 'white', padding: '0 4px' }}>
                    {label}
                </InputLabel>
            )}
            <MuiNativeSelect
                value={displayValue}
                onChange={handleChange}
                input={<InputBase fullWidth sx={{
                    'label + &': { marginTop: 0 }, // Reset margin since we use outlined label
                    '& .MuiInputBase-input': {
                        borderRadius: '8px',
                        position: 'relative',
                        backgroundColor: disabled ? '#f5f5f5' : '#fff',
                        border: '1px solid #c4c4c4', // Outlined border
                        fontSize: 14,
                        padding: '10px 26px 10px 12px', // Comfortable padding
                        transition: 'all 0.2s',
                        fontFamily: 'Roboto',
                        '&:focus': {
                            borderRadius: '8px',
                            borderColor: '#1976d2',
                            borderWidth: 2
                        },
                        '&:hover:not(:disabled)': {
                            borderColor: 'black'
                        }
                    },
                }} />}
            >
                {type === 'number' && <option value="NaN">-- Chọn --</option>}
                {options?.map((item: any, idx: number) => {
                    const value = fieldValue ? String(item[fieldValue]) : String(item[defaultValue]);
                    const title = fieldString ? item[fieldString] : item[defaultTitle];
                    return (
                        <option key={idx} value={value}>
                            {title}
                        </option>
                    );
                })}
            </MuiNativeSelect>
            {isError && (
                <FormHelperText>{errorMessage}</FormHelperText>
            )}
        </FormControl>
    );
};
