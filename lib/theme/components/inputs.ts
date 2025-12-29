import { Components, Theme } from '@mui/material/styles';

const fontFamily = [
    "Arial",
    "-apple-system",
    "BlinkMacSystemFont",
    '"Segoe UI"',
    "Roboto",
    '"Helvetica Neue"',
    "sans-serif",
    '"Apple Color Emoji"',
    '"Segoe UI Emoji"',
    '"Segoe UI Symbol"',
].join(",");

const helperTextColor = "#6c757d";
const validColor = "#28a745";
const errorColor = "#dc3545";

export const MuiInputBase: Components<Theme>['MuiInputBase'] = {
    styleOverrides: {
        root: {
            "label + &": {
                marginTop: 3,
            },
        },
        input: {
            fontSize: "12px",
            borderRadius: 4,
            position: "relative",
            backgroundColor: "#fff",
            border: "1px solid #ced4da",
            width: "100%",
            padding: "8px 10px",
            "&:focus": {
                outline: "none",
                borderRadius: 4,
                borderColor: "#80bdff",
            },
            fontFamily,
            "&[aria-invalid=true]": {
                border: "1px solid #dc3545",
            },
        },
        inputMultiline: {
            padding: "8px 10px",
        },
    },
};

export const MuiInputLabel: Components<Theme>['MuiInputLabel'] = {
    styleOverrides: {
        root: {
            paddingBottom: 5,
            position: "initial",
            textAlign: "left",
            transform: "none",
            fontSize: "12px",
            fontWeight: 700,
            color: "#7F7F7F",
            fontFamily,
            "&.Mui-focused": {
                color: "#7F7F7F",
            },
            "& .MuiFormLabel-asterisk": {
                color: "red",
                "&::before": {
                    content: '"("',
                    marginRight: -3,
                },
                "&::after": {
                    content: '")"',
                },
                paddingLeft: 5,
            },
        },
        shrink: {
            transition: "none",
            transform: "none",
            color: "#7F7F7F",
        },
        animated: {
            transition: "none",
        },
    },
};

export const MuiFormHelperText: Components<Theme>['MuiFormHelperText'] = {
    styleOverrides: {
        root: {
            fontFamily,
            color: helperTextColor,
            lineHeight: "19.2px",
            marginTop: 1.5,
            fontSize: "11px",
            "&.Mui-error": {
                color: errorColor,
            },
            "&.-valid": {
                color: validColor,
            },
            "&.-error": {
                color: errorColor,
            },
        },
    },
};
