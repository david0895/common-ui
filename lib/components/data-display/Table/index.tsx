import { Table as MuiTable, TableContainer } from "@mui/material";
import React from "react";
import { Column, TableInstance } from "react-table";
import { TableHeader } from "./TableHeader";
import { TableBody } from "./TableBody";
import { TableFooter } from "./TableFooter";
import { Pageable } from "./types";

export interface TableProps<D extends object> {
    columns: Array<Column<D>>;
    table: TableInstance<D>;
    data?: Array<D>;
    pageParams: Pageable;
    onChangePage: (value: number) => void;
    onChangeRowsPerPage: (rowsPerPage: number) => void;
    handleSort?: (name: string, sort: "ASC" | "DESC") => void;
    color?: string;
    rowHeight?: string | number;
    paginationText?: string;
    hiddenSTT?: boolean;
    pageOption?: number[];
}

export const Table = <D extends object>({
    table,
    columns,
    pageParams,
    onChangePage,
    onChangeRowsPerPage,
    handleSort,
    data,
    rowHeight,
    paginationText,
    hiddenSTT,
    pageOption = [10, 20, 30, 40, 50]
}: TableProps<D>) => {
    const [loading, setLoading] = React.useState<boolean>(true);

    const { rows, getTableBodyProps, headerGroups, getTableProps, prepareRow } = table;

    function counterSTT(): number {
        if (pageParams) {
            return pageParams.page * pageParams.rowsPerPage;
        }
        return 0;
    }

    React.useEffect(() => {
        // Simplified loading simulation/logic from source
        if (rows) {
            setLoading(false);
        }
    }, [rows]);

    return (
        <TableContainer style={{ overflow: "auto" }}>
            <MuiTable stickyHeader style={{ overflow: "hidden" }} {...getTableProps()}>
                <TableHeader headerGroups={headerGroups} handleSort={handleSort} rowHeight={rowHeight} hiddenSTT={hiddenSTT} />
                <TableBody
                    counterSTT={counterSTT}
                    columns={columns}
                    rows={rows}
                    prepareRow={prepareRow}
                    getTableBodyProps={getTableBodyProps}
                    loading={loading}
                    data={data}
                    rowHeight={rowHeight}
                    hiddenSTT={hiddenSTT}
                />
            </MuiTable>
            <TableFooter
                pageOption={pageOption}
                pageParams={pageParams}
                onChangePage={onChangePage}
                onChangeRowsPerPage={onChangeRowsPerPage}
                loading={loading}
                paginationText={paginationText}
            />
        </TableContainer>
    );
};
