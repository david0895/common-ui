import { Box, TableHead, TableRow } from "@mui/material";
import { Cell } from "./TableCommons";
import { HeaderGroup } from "react-table";

export interface TableHeaderProps<D extends object> {
    headerGroups: Array<HeaderGroup<D>>;
    enableSort?: boolean;
    handleSort?: (name: string, sort: "ASC" | "DESC") => void;
    rowHeight?: string | number;
    hiddenSTT?: boolean;
}

export const TableHeader = <D extends object>({ headerGroups, rowHeight, hiddenSTT }: TableHeaderProps<D>) => {
    return (
        <TableHead>
            {headerGroups.map((headerGroup, i) => (
                <TableRow {...headerGroup.getHeaderGroupProps()} key={i}
                    style={{
                        background: "#FAFAFA",
                        padding: 0,
                        height: rowHeight || 'auto'
                    }}
                >
                    {!hiddenSTT && (
                        <Cell
                            component="th"
                            scope="row"
                            align="center"
                            width={"0.1%"}
                            style={{
                                border: "none",
                                backgroundColor: "#E6F4FF",
                                padding: rowHeight ? "10px 8px" : "13px 12px",
                                height: rowHeight || 'auto',
                            }}
                        >
                            <Box component="span" textAlign="center" style={{ fontWeight: 500, fontSize: 14, color: "#212121" }}>
                                STT
                            </Box>
                        </Cell>
                    )}
                    {headerGroup.headers.map((column: any, j) => {
                        return (
                            <Cell
                                component="th"
                                scope="row"
                                align={column.Header === "Xử lý" ? "right" : "left"}
                                width={`${column.maxWidth}%`}
                                style={{
                                    border: "none",
                                    backgroundColor: "#E6F4FF",
                                    padding: rowHeight ? "10px 8px" : "13px 12px",
                                    height: rowHeight || 'auto'
                                }}
                                key={j}
                                // React-table props
                                {...column.getHeaderProps()}
                            >
                                <Box component="span" style={{ fontWeight: 500, fontSize: 14, color: "#212121" }}>
                                    {column.render("Header")}
                                </Box>
                            </Cell>
                        );
                    })}
                </TableRow>
            ))}
        </TableHead>
    );
};
