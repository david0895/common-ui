import { Components, Theme } from '@mui/material/styles';

export const MuiButton: Components<Theme>['MuiButton'] = {
    styleOverrides: {
        root: {
            textTransform: "none",
            fontSize: "12px",
        },
        text: {
            textTransform: "none",
        },
        containedPrimary: {
            boxShadow: "none",
            "&:hover": {
                backgroundColor: "#367fa9",
                boxShadow: "none",
            },
        },
        textPrimary: {
            boxShadow: "none",
            "&:hover": {
                boxShadow: "none",
            },
        },
        contained: {
            boxShadow: "none",
            "&:hover": {
                boxShadow: "none",
            },
        },
    },
};
