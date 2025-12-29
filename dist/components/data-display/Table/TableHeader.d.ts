import { HeaderGroup } from 'react-table';

export interface TableHeaderProps<D extends object> {
    headerGroups: Array<HeaderGroup<D>>;
    enableSort?: boolean;
    handleSort?: (name: string, sort: "ASC" | "DESC") => void;
    rowHeight?: string | number;
    hiddenSTT?: boolean;
}
export declare const TableHeader: <D extends object>({ headerGroups, rowHeight, hiddenSTT }: TableHeaderProps<D>) => import("react/jsx-runtime").JSX.Element;
