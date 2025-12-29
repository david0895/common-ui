import { FieldGeneral } from '../../types';

export type DatePickerProps<T = any> = FieldGeneral<T> & {
    minDate?: any;
    maxDate?: any;
};
export declare const DatePicker: <T extends {
    [key: string]: any;
}>(props: DatePickerProps<T>) => import("react/jsx-runtime").JSX.Element;
