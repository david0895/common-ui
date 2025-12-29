import { default as React } from 'react';
import { Pageable } from './types';

export interface TableFooterProps {
    pageParams: Pageable;
    loading?: boolean;
    onChangePage: (value: number) => void;
    onChangeRowsPerPage: (rowsPerPage: number) => void;
    padding?: string;
    paginationText?: string;
    pageOption?: number[];
}
export declare const TableFooter: React.FC<TableFooterProps>;
