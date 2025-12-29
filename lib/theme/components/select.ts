import { Components, Theme } from '@mui/material/styles';

export const MuiSelect: Components<Theme>['MuiSelect'] = {
    styleOverrides: {
        select: {
            borderRadius: 4,
            "&:focus": {
                borderRadius: 4,
            },
        },
    },
};

export const MuiNativeSelect: Components<Theme>['MuiNativeSelect'] = {
    styleOverrides: {
        select: {
            borderRadius: 4,
            "&:focus": {
                borderRadius: 4,
            },
        },
    },
};
