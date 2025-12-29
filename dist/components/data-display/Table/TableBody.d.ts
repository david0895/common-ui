import { Column, Row, TableBodyPropGetter, TableBodyProps } from 'react-table';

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
export declare const TableBody: <D extends object>({ rows, columns, getTableBodyProps, prepareRow, loading, counterSTT, rowHeight, hiddenSTT, }: TableBodyIProps<D>) => import("react/jsx-runtime").JSX.Element;
