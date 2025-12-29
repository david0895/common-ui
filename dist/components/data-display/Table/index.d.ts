import { Column, TableInstance } from 'react-table';
import { Pageable } from './types';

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
export declare const Table: <D extends object>({ table, columns, pageParams, onChangePage, onChangeRowsPerPage, handleSort, data, rowHeight, paginationText, hiddenSTT, pageOption }: TableProps<D>) => import("react/jsx-runtime").JSX.Element;
