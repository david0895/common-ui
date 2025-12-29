import { LinearProgress, TableBody as MuiTableBody, TableRow } from "@mui/material";
import { Cell } from "./TableCommons";
import React from "react";
import { Column, Row, TableBodyPropGetter, TableBodyProps } from "react-table";

export interface TableBodyIProps<D extends object> {
    columns: Array<Column<D>>;
    rows: Array<Row<D>>;
    getTableBodyProps: (propGetter?: TableBodyPropGetter<D>) => TableBodyProps;
    prepareRow: (row: Row<D>) => void;
    loading: boolean;
    counterSTT: () => number;
    data?: Array<D>;
    rowHeight?: string | number;
    hiddenSTT?: boolean;
}

export const TableBody = <D extends object>({
    rows,
    columns,
    getTableBodyProps,
    prepareRow,
    loading,
    counterSTT,
    rowHeight,
    hiddenSTT,
}: TableBodyIProps<D>) => {
    return (
        <MuiTableBody {...getTableBodyProps()}>
            {!loading &&
                rows.map((row, i) => {
                    const dataRow: any = row.original;
                    let style: React.CSSProperties = dataRow["style"] ? (dataRow["style"] as React.CSSProperties) : ({} as React.CSSProperties);

                    if (rowHeight) {
                        style = { ...style, height: rowHeight };
                    }

                    prepareRow(row);
                    return (
                        <TableRow style={style} hover {...row.getRowProps()} key={i}>
                            {!hiddenSTT && (
                                <Cell
                                    align="center"
                                    scope="row"
                                    style={{
                                        ...style,
                                        fontSize: Number(style.fontSize ? style.fontSize : 14),
                                        fontWeight: 400,
                                        borderBottom: "1px solid #E0E0E0",
                                        borderTop: "none",
                                        borderLeft: "none",
                                        borderRight: "none",
                                        padding: rowHeight ? "10px 8px" : "4px 12px",
                                        verticalAlign: "middle",
                                    }}
                                >
                                    {i + 1 + counterSTT()}
                                </Cell>
                            )}
                            {row.cells.map((cell, index) => {
                                return (
                                    <Cell
                                        align="left"
                                        scope="row"
                                        {...cell.getCellProps()}
                                        key={index}
                                        style={{
                                            ...style,
                                            fontSize: Number(style.fontSize ? style.fontSize : 14),
                                            fontWeight: 400,
                                            borderBottom: "1px solid #E0E0E0",
                                            borderTop: "none",
                                            borderLeft: "none",
                                            borderRight: "none",
                                            padding: rowHeight ? "10px 8px" : "4px 12px",
                                            verticalAlign: "middle",
                                        }}
                                    >
                                        {cell.render("Cell")}
                                    </Cell>
                                );
                            })}
                        </TableRow>
                    );
                })}
            {loading && (
                <TableRow>
                    <Cell scope="row" colSpan={columns.length + 2} style={{ border: "1px solid #F5F5F5", textAlign: "center" }}>
                        <LinearProgress />
                    </Cell>
                </TableRow>
            )}
            {!loading && rows.length === 0 && (
                <TableRow>
                    <Cell colSpan={columns.length + 2} style={{ border: "1px solid #F5F5F5", textAlign: "center", fontSize: 14, fontWeight: 400 }}>
                        Không có dữ liệu
                    </Cell>
                </TableRow>
            )}
        </MuiTableBody>
    );
};
