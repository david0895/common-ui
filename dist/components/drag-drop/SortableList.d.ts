import { default as React } from 'react';

export interface SortableListProps<T> {
    items: T[];
    keyField?: keyof T;
    renderItem: (item: T, index: number) => React.ReactNode;
    onDragEnd: (items: T[]) => void;
}
export declare function SortableList<T extends {
    [key: string]: any;
}>(props: SortableListProps<T>): import("react/jsx-runtime").JSX.Element;
