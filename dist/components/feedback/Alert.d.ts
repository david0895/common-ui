import { default as React } from 'react';
import { AlertProps as MuiAlertProps } from '@mui/material';

export interface AlertProps extends MuiAlertProps {
}
export declare const Alert: React.ForwardRefExoticComponent<Omit<AlertProps, "ref"> & React.RefAttributes<HTMLDivElement>>;
