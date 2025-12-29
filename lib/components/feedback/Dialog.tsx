import React from 'react';
import {
    Dialog as MuiDialog,
    DialogTitle as MuiDialogTitle,
    DialogContent as MuiDialogContent,
    DialogActions as MuiDialogActions,
    IconButton,
    Typography,
    styled,
    DialogProps as MuiDialogProps
} from '@mui/material';

export interface DialogProps extends Omit<MuiDialogProps, 'title'> {
    title?: React.ReactNode;
    onClose?: (event: {}, reason: "backdropClick" | "escapeKeyDown" | "closeButtonClick") => void;
    showCloseIcon?: boolean;
}

const StyledDialog = styled(MuiDialog)(() => ({
    '& .MuiDialog-paper': {
        borderRadius: 12, // More rounded as per design
        padding: 0,
    },
}));

const StyledDialogTitle = styled(MuiDialogTitle)(() => ({
    padding: '16px 24px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottom: '1px solid #F0F0F0',
    '& .MuiTypography-root': {
        fontSize: 18,
        fontWeight: 600,
        color: '#212121',
    }
}));

export const Dialog: React.FC<DialogProps> = (props) => {
    const { title, children, onClose, showCloseIcon = true, ...rest } = props;

    const handleClose = (e: any) => {
        if (onClose) onClose(e, "closeButtonClick");
    };

    return (
        <StyledDialog onClose={onClose as any} {...rest}>
            {title && (
                <StyledDialogTitle>
                    <Typography variant="h6" component="div">
                        {title}
                    </Typography>
                    {showCloseIcon && onClose ? (
                        <IconButton
                            aria-label="close"
                            onClick={handleClose}
                            sx={{
                                color: (theme) => theme.palette.grey[500],
                                marginRight: -1,
                            }}
                            size="small"
                        >
                            <i className="fas fa-times" style={{ fontSize: 18 }} />
                        </IconButton>
                    ) : null}
                </StyledDialogTitle>
            )}
            {children}
        </StyledDialog>
    );
};

export const DialogContent = styled(MuiDialogContent)(() => ({
    padding: '24px',
}));

export const DialogActions = styled(MuiDialogActions)(() => ({
    padding: '16px 24px',
    borderTop: '1px solid #F0F0F0',
    justifyContent: 'flex-end',
    gap: 8,
}));
