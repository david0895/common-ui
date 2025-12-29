import React from 'react';
import { SimpleTreeView } from '@mui/x-tree-view/SimpleTreeView';
import { TreeItem } from '@mui/x-tree-view/TreeItem';
import { styled } from '@mui/material/styles';
import { Box } from '@mui/material';

// Styled TreeItem for customization if needed
const StyledTreeItem = styled(TreeItem)(({ theme }) => ({
    '& .MuiTreeItem-content': {
        borderRadius: 4,
        padding: '4px 8px',
        '&.Mui-selected': {
            backgroundColor: '#e6f7ff',
            color: theme.palette.primary.main,
            '&:hover': {
                backgroundColor: '#bae7ff',
            },
        },
    },
}));

export interface TreeItemData {
    id: string;
    label: string;
    children?: TreeItemData[];
    [key: string]: any;
}

export interface TreeViewProps {
    items?: TreeItemData[]; // Data-driven approach
    children?: React.ReactNode; // Composition approach
    defaultExpandedItems?: string[];
    defaultSelectedItems?: string[]; // For single select, usually string | null, but SimpleTreeView can be multi
    onItemSelectionToggle?: (event: React.SyntheticEvent | null, itemId: string, isSelected: boolean) => void;
    multiSelect?: boolean;
}

export const TreeView: React.FC<TreeViewProps> = ({
    items,
    children,
    defaultExpandedItems,
    onItemSelectionToggle,
    multiSelect = false,
    ...rest
}) => {

    // Recursive render function
    const renderTree = (nodes: TreeItemData) => (
        <StyledTreeItem key={nodes.id} itemId={nodes.id} label={nodes.label}>
            {Array.isArray(nodes.children)
                ? nodes.children.map((node) => renderTree(node))
                : null}
        </StyledTreeItem>
    );

    return (
        <Box sx={{ minHeight: 200, flexGrow: 1, maxWidth: 400 }}>
            <SimpleTreeView
                defaultExpandedItems={defaultExpandedItems}
                // slots replaced defaultCollapseIcon in v7 (or use slots prop)
                slots={{
                    expandIcon: () => <i className="fas fa-chevron-right" style={{ fontSize: 12, color: '#999' }} />,
                    collapseIcon: () => <i className="fas fa-chevron-down" style={{ fontSize: 12, color: '#999' }} />,
                    endIcon: () => <div style={{ width: 12 }} />, // Placeholder for alignment
                }}
                multiSelect={multiSelect}
                onItemSelectionToggle={onItemSelectionToggle}
                {...rest}
            >
                {items ? items.map((node) => renderTree(node)) : children}
            </SimpleTreeView>
        </Box>
    );
};
