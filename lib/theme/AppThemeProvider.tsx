import React, { useMemo, useState } from 'react';
import { createTheme, ThemeProvider, StyledEngineProvider, Theme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

import { MuiInputBase, MuiInputLabel, MuiFormHelperText } from './components/inputs';
import { MuiButton } from './components/button';
import { MuiSelect, MuiNativeSelect } from './components/select';
import { MuiTypography, MuiTableCell, MuiSwitch } from './components/dataDisplay';

export interface AppThemeProviderProps {
    children: React.ReactNode;
}

export const AppThemeProvider: React.FC<AppThemeProviderProps> = ({ children }) => {
    // --- Theme Light Config ---
    const themeLight = useMemo(() => createTheme({
        palette: {
            primary: {
                main: "#367fa9",
            },
        },
        components: {
            MuiInputBase,
            MuiInputLabel,
            MuiFormHelperText,
            MuiButton,
            MuiSelect,
            MuiNativeSelect,
            MuiTypography,
            MuiTableCell,
            MuiSwitch,
        },
    }), []);

    // Placeholder for Dark Theme if needed later
    const [theme] = useState<Theme>(themeLight);

    return (
        <StyledEngineProvider injectFirst>
            <ThemeProvider theme={theme}>
                <CssBaseline />
                {children}
            </ThemeProvider>
        </StyledEngineProvider>
    );
};
