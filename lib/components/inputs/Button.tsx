import React from "react";
import { Button as MuiButton, ButtonProps as MuiButtonProps, CircularProgress } from "@mui/material";

export interface ButtonProps extends MuiButtonProps {
    loading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>((props, ref) => {
    const { children, loading, disabled, startIcon, sx, ...rest } = props;
    return (
        <MuiButton
            ref={ref}
            disabled={disabled || loading}
            startIcon={loading ? <CircularProgress size={16} color="inherit" /> : startIcon}
            sx={{ borderRadius: '8px', ...sx }}
            {...rest}
        >
            {children}
        </MuiButton>
    );
});

Button.displayName = "Button";
