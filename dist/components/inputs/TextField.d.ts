import { TextFieldProps as MuiTextFieldProps } from '@mui/material';
import { FieldGeneral } from '../../types';

export type TextFieldProps<T = any> = FieldGeneral<T> & Omit<MuiTextFieldProps, 'name' | 'onChange' | 'onBlur'>;
export declare const TextField: <T extends {
    [key: string]: any;
}>(props: TextFieldProps<T>) => import("react/jsx-runtime").JSX.Element;
