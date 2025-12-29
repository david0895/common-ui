import { default as React } from 'react';
import { Column } from 'react-table';

export type { Column } from 'react-table';
export interface FilterConfig {
    type: 'text' | 'select' | 'date';
    name: string;
    label?: string;
    placeholder?: string;
    options?: {
        value: any;
        label: string;
    }[];
    colSpan?: number;
}
export interface MasterTableProps<T extends object> {
    loading?: boolean;
    filters?: any;
    filterConfigs?: FilterConfig[];
    onSearch?: () => void;
    onReset?: () => void;
    onFilterChange?: (name: string, value: any) => void;
    children?: React.ReactNode;
    hideToolbar?: boolean;
    onAdd?: () => void;
    addButtonLabel?: string;
    columns: Column<T>[];
    data: T[];
    total: number;
    page: number;
    size: number;
    onPageChange: (page: number) => void;
    onSizeChange: (size: number) => void;
}
export declare function MasterTable<T extends object>(props: MasterTableProps<T>): import("react/jsx-runtime").JSX.Element;
