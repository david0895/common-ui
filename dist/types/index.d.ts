export interface FieldGeneral<T = any> {
    formik?: any;
    name?: string | keyof T;
    label?: string;
    required?: boolean;
    disabled?: boolean;
    nameObject?: string;
    names?: (string | keyof T)[];
    InputProps?: any;
    placeholder?: string;
    type?: string;
    handleBlur?: (value: any) => void;
    unit?: string;
    max?: number;
    options?: any[];
    fieldString?: string;
    fieldValue?: string;
    handleChangeOveride?: (e: any) => void;
    subName?: string;
}
