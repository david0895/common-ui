import { default as React } from 'react';

export interface TreeItemData {
    id: string;
    label: string;
    children?: TreeItemData[];
    [key: string]: any;
}
export interface TreeViewProps {
    items?: TreeItemData[];
    children?: React.ReactNode;
    defaultExpandedItems?: string[];
    defaultSelectedItems?: string[];
    onItemSelectionToggle?: (event: React.SyntheticEvent | null, itemId: string, isSelected: boolean) => void;
    multiSelect?: boolean;
}
export declare const TreeView: React.FC<TreeViewProps>;
