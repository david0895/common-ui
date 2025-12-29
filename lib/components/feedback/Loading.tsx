import React from "react";
import { CircularProgress, Backdrop, BackdropProps } from "@mui/material";

export interface LoadingProps extends BackdropProps {
    open: boolean;
}

export const Loading: React.FC<LoadingProps> = ({ open, style, ...props }) => {
    return (
        <Backdrop
            open={open}
            style={{ zIndex: 1500, color: "#fff", ...style }}
            {...props}
        >
            <CircularProgress color="inherit" />
        </Backdrop>
    );
};
