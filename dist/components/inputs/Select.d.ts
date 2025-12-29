import { FieldGeneral } from '../../types';

export type SelectProps<T = any> = FieldGeneral<T>;
export declare const Select: <T extends {
    [key: string]: any;
}>(props: SelectProps<T>) => import("react/jsx-runtime").JSX.Element;
