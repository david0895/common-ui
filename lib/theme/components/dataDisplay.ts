import { Components, Theme } from '@mui/material/styles';

export const MuiTypography: Components<Theme>['MuiTypography'] = {
    styleOverrides: {
        body1: {
            fontSize: 12,
        },
    },
};

export const MuiTableCell: Components<Theme>['MuiTableCell'] = {
    styleOverrides: {
        root: {
            fontSize: 12,
        },
    },
};

export const MuiSwitch: Components<Theme>['MuiSwitch'] = {
    styleOverrides: {
        thumb: {
            color: "#fff",
        },
    },
};
