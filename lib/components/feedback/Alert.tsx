import React from "react";
import { Alert as MuiAlert, AlertProps as MuiAlertProps } from "@mui/material";

export interface AlertProps extends MuiAlertProps {
    // Open for extension
}

export const Alert = React.forwardRef<HTMLDivElement, AlertProps>((props, ref) => {
    const { children, elevation = 6, variant = "filled", ...rest } = props;
    return (
        <MuiAlert
            ref={ref}
            elevation={elevation}
            variant={variant}
            {...rest}
        >
            {children}
        </MuiAlert>
    );
});

Alert.displayName = "Alert";
