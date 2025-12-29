

import React from 'react';
import { Box, styled, Stack, IconButton, Tooltip } from '@mui/material';
import { Button } from '../inputs/Button';
import { TextField } from '../inputs/TextField';
import { Select } from '../inputs/Select';
import { Table } from '../data-display/Table';
// Removed MUI Icons
import { useTable, usePagination, useSortBy, Column } from 'react-table';
export type { Column } from 'react-table';

// Define generic types for filters
export interface FilterConfig {
    type: 'text' | 'select' | 'date';
    name: string;
    label?: string;
    placeholder?: string;
    options?: { value: any; label: string }[];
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

    // Action Props
    onAdd?: () => void;
    addButtonLabel?: string;

    // Table Props
    columns: Column<T>[];
    data: T[];
    total: number;
    page: number;
    size: number;
    onPageChange: (page: number) => void;
    onSizeChange: (size: number) => void;
}

const ActionButton = styled(IconButton, {
    shouldForwardProp: (prop) => prop !== 'bgColor'
})<{ bgColor?: string }>(({ bgColor }) => ({
    backgroundColor: bgColor,
    color: '#fff',
    borderRadius: 8,
    width: 40,
    height: 40,
    '&:hover': {
        backgroundColor: bgColor,
        filter: 'brightness(0.9)'
    }
}));

export function MasterTable<T extends object>(props: MasterTableProps<T>) {
    const {
        filters,
        filterConfigs,
        onSearch,
        onReset,
        onFilterChange,
        onAdd,
        addButtonLabel = "Thêm mới",
        // Table Props
        columns,
        data,
        total,
        page,
        size,
        onPageChange,
        onSizeChange,
        children,
        hideToolbar
    } = props;

    // React-table instance creation
    const tableInstance = useTable(
        {
            columns,
            data,
            initialState: { pageIndex: page, pageSize: size },
            manualPagination: true,
            pageCount: Math.ceil(total / size),
        } as any,
        useSortBy,
        usePagination
    );

    // Render filter input based on type
    const renderFilterInput = (config: FilterConfig) => {
        const { type, name, placeholder, label, options } = config;

        const handleChange = (e: any) => {
            // Extract value depending on event type or component behavior
            // Standard HTML event or simple value
            const val = e?.target?.value !== undefined ? e.target.value : e;
            if (onFilterChange) onFilterChange(name, val);
        };

        const value = filters?.[name] || '';

        // Cast components to any to bypass strict generic prop checks in this wrapper
        const AnySelect = Select as any;
        const AnyTextField = TextField as any;

        switch (type) {
            case 'select':
                return (
                    <AnySelect
                        key={name}
                        name={name}
                        label={placeholder}
                        options={options}
                        value={value}
                        onChange={handleChange}
                        displayEmpty
                    />
                );
            case 'text':
            default:
                return (
                    <AnyTextField
                        key={name}
                        name={name}
                        placeholder={placeholder || label}
                        value={value}
                        onChange={handleChange}
                        size="small"
                    />
                );
        }
    };

    return (
        <Box sx={{ width: '100%' }}>
            {/* Filter & Action Bar */}
            {/* Filter & Action Bar */}
            {!hideToolbar && (
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>

                    {/* Left: Filters + Search/Reset Buttons */}
                    <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', flex: 1, mr: 2, flexWrap: 'wrap' }}>

                        {/* Render Filters */}
                        {filterConfigs?.map(config => (
                            <Box key={config.name} sx={{ width: config.type === 'select' ? 200 : 250 }}>
                                {renderFilterInput(config)}
                            </Box>
                        ))}

                        {/* Filter Actions */}
                        <Stack direction="row" spacing={1}>
                            <Tooltip title="Tìm kiếm">
                                <ActionButton bgColor="#00C853" onClick={onSearch} size="small">
                                    <i className="fas fa-search" style={{ fontSize: 18 }} />
                                </ActionButton>
                            </Tooltip>
                            <Tooltip title="Làm mới">
                                <ActionButton bgColor="#FF5252" onClick={onReset} size="small">
                                    <i className="fas fa-sync" style={{ fontSize: 16 }} />
                                </ActionButton>
                            </Tooltip>
                        </Stack>
                    </Box>

                    {/* Right: Add Button */}
                    {onAdd && (
                        <Button
                            variant="contained"
                            color="primary"
                            startIcon={<i className="fas fa-plus" />}
                            onClick={onAdd}
                            sx={{
                                textTransform: 'none',
                                height: 40,
                                borderRadius: '8px',
                                backgroundColor: '#0091FF', // Match image blue
                                boxShadow: 'none',
                                fontWeight: 500
                            }}
                        >
                            {addButtonLabel}
                        </Button>
                    )}
                </Box>
            )}

            {children}

            {/* Table Area */}
            <Table
                table={tableInstance as any}
                columns={columns}
                data={data}
                pageParams={{
                    page: page,
                    rowsPerPage: size,
                    total: total,
                    lastPage: Math.ceil(total / size)
                }}
                onChangePage={onPageChange}
                onChangeRowsPerPage={onSizeChange}
            // loading prop is not currently supported by Table component, it handles it internally via rows
            // We might want to pass it if we update Table, but for now we skip to avoid TS error
            />
        </Box>
    );
}
