export interface FieldGeneral<T = any> {

    formik?: any; // Using any for flexibility or precise FormikProps<T> if generic
    name?: string | keyof T;
    label?: string;
    required?: boolean;
    disabled?: boolean;
    nameObject?: string; // specific logic for object.property binding
    names?: (string | keyof T)[]; // specific logic for multiple fields binding
    InputProps?: any; // MUI InputProps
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
