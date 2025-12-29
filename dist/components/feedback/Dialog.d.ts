import { default as React } from 'react';
import { DialogProps as MuiDialogProps } from '@mui/material';

export interface DialogProps extends Omit<MuiDialogProps, 'title'> {
    title?: React.ReactNode;
    onClose?: (event: {}, reason: "backdropClick" | "escapeKeyDown" | "closeButtonClick") => void;
    showCloseIcon?: boolean;
}
export declare const Dialog: React.FC<DialogProps>;
export declare const DialogContent: import('@emotion/styled').StyledComponent<import('@mui/material').DialogContentProps & import('@mui/system').MUIStyledCommonProps<import('@mui/material').Theme>, {}, {}>;
export declare const DialogActions: import('@emotion/styled').StyledComponent<import('@mui/material').DialogActionsProps & import('@mui/system').MUIStyledCommonProps<import('@mui/material').Theme>, {}, {}>;
