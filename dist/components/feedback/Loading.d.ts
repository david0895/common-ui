import { default as React } from 'react';
import { BackdropProps } from '@mui/material';

export interface LoadingProps extends BackdropProps {
    open: boolean;
}
export declare const Loading: React.FC<LoadingProps>;
