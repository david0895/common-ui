import { DatePicker as MuiDatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs, { Dayjs } from 'dayjs';
import 'dayjs/locale/vi';
import { getIn } from 'formik';
import { FieldGeneral } from '../../types';

// Set default locale to VI
dayjs.locale('vi');

export type DatePickerProps<T = any> = FieldGeneral<T> & {
    minDate?: any;
    maxDate?: any;
};

export const DatePicker = <T extends { [key: string]: any }>(props: DatePickerProps<T>) => {
    const {
        formik,
        name,
        label,
        required = false,
        nameObject,
        names,
        disabled = false,
        minDate,
        maxDate,
    } = props;

    // Helper: Logic to sync related string field (e.g. fromDate -> fromDateStr)
    const handleFormikChange = (date: Date | null, _val: string | null) => {
        if (names) {
            names.forEach((item) => {
                const key = String(item);
                if (/Str/.test(key)) {
                    formik?.setFieldValue?.(key, _val);
                }
                formik?.setFieldValue?.(String(nameObject ? nameObject : item), date);
            });
        }
        if (nameObject) {
            formik?.setFieldValue?.(nameObject, date);
            return;
        }
        if (name) {
            formik?.setFieldValue?.(String(name), date);
        }
    };

    const getValue = (): Dayjs | null => {
        if (!formik) return null;
        let val: any = null;
        if (nameObject) {
            const parts = nameObject.split('.');
            val = formik.values[parts[0]]?.[parts[1]];
        } else if (name) {
            val = formik.values[String(name)];
        }
        return val ? dayjs(val) : null;
    };

    const fieldName = String(nameObject ? nameObject : name);
    const isError = Boolean(getIn(formik?.errors, fieldName));
    const errorMessage = getIn(formik?.errors, fieldName);

    return (
        <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="vi">
            <MuiDatePicker
                label={label}
                disabled={disabled}
                value={getValue()}
                format="DD/MM/YYYY"
                minDate={minDate ? dayjs(minDate) : undefined}
                maxDate={maxDate ? dayjs(maxDate) : undefined}
                onChange={(newValue: Dayjs | null) => {
                    const dateObj = newValue ? newValue.toDate() : null;
                    const strVal = newValue ? newValue.format('DD/MM/YYYY') : null;
                    handleFormikChange(dateObj, strVal);
                }}
                slotProps={{
                    textField: {
                        required: required,
                        fullWidth: true,
                        variant: 'outlined',
                        error: isError,
                        helperText: isError ? String(errorMessage) : undefined,
                        sx: {
                            '& .MuiInputLabel-root': { fontSize: 14, color: '#414651' },
                            '& .MuiOutlinedInput-root': {
                                borderRadius: '8px', // Rounded corners
                                fontSize: 14,
                            }
                        }
                    },
                    openPickerButton: { size: 'small' }
                }}
            />
        </LocalizationProvider>
    );
};
