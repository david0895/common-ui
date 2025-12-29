import { styled } from "@mui/material/styles";
import TableCell, { tableCellClasses } from "@mui/material/TableCell";
import TableRow from "@mui/material/TableRow";
import { green, grey, red } from "@mui/material/colors";

export const Cell = styled(TableCell)(() => ({
    [`&.${tableCellClasses.head}`]: {
        backgroundColor: "#E6F4FF",
        color: "#212121",
        borderBottom: "1px solid #b3d7ff",
        fontWeight: 600,
        fontSize: "13px",
        lineHeight: "1.2rem",
        padding: "12px 16px",
    },
    [`&.${tableCellClasses.body}`]: {
        fontSize: "14px",
        color: "#333",
        borderBottom: "1px solid #f0f0f0",
        padding: "8px 16px",
        wordBreak: "break-word",
    },
}));

export const Row = styled(TableRow)(() => ({
    "&:nth-of-type(odd)": {
        backgroundColor: "#ffffff",
    },
    "&:nth-of-type(even)": {
        backgroundColor: "#F8F9FA",
    },
    "&:hover": {
        backgroundColor: "#F5F5F5 !important",
    },
}));

export const RowSelect = styled(TableRow)(({ theme }) => ({
    cursor: "pointer",
    "&:nth-of-type(odd)": {
        backgroundColor: "#f7f7f7",
    },
    "&:nth-of-type(even)": {
        backgroundColor: "#fff",
    },
    "&:hover": {
        backgroundColor: theme.palette.action.hover,
    },
}));

export const CheckIconActive = () => {
    return <i className="fas fa-check-circle" style={{ color: green[600], fontSize: 16 }} />;
};

export const CheckIconDeActive = () => {
    return <i className="fas fa-check-circle" style={{ color: grey[400], fontSize: 16 }} />;
};

export const IconError = () => {
    return <i className="fas fa-times-circle" style={{ color: red[600], fontSize: 16 }} />;
};
