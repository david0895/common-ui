import React from 'react';
import {
    Box,
    InputBase,
    MenuItem,
    Select,
    Pagination,
    styled,
    SelectChangeEvent,
    Typography,
} from '@mui/material';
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

const StyledPagination = styled(Pagination)(() => ({
    '& .MuiPaginationItem-root': {
        border: '1px solid #E0E0E0', // Added border to items for consistency
        backgroundColor: '#FFFFFF',
        color: '#212121',
        fontSize: '14px',
        '&:hover': {
            backgroundColor: '#F5F5F5',
            borderColor: '#dcdcdc',
        },
    },
    '& .MuiPaginationItem-root.Mui-selected': {
        backgroundColor: '#E6F4FF !important',
        color: '#0078D4', // Stronger blue for text
        borderColor: '#E6F4FF',
        fontWeight: 600,
        '&:hover': {
            backgroundColor: '#D0EBFF !important',
        },
    },
    '& .MuiPaginationItem-ellipsis': {
        border: 'none',
        backgroundColor: 'transparent',
    },
}));

const CustomInputBase = styled(InputBase)(() => ({
    '& .MuiInputBase-input': {
        background: '#FFFFFF', // Changed from #F0F0F0 to White
        border: '1px solid #E0E0E0', // Added border
        height: '32px', // Slightly smaller to match compact UI
        minHeight: '32px',
        width: '60px', // Adjusted width
        borderRadius: '6px', // Smooth corners
        padding: '0 8px !important', // Adjusted padding
        textAlign: 'left', // Text left aligned in dropdown usually? Or center. Image shows '10' centered.
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center', // Keep centered
        fontSize: '14px',
        fontWeight: 400,
        color: '#212121',
        '&:focus': {
            background: '#FFFFFF',
            borderColor: '#2196F3', // Highlight color
        },
    },
}));

export const TableFooter: React.FC<TableFooterProps> = ({
    pageParams,
    onChangePage,
    onChangeRowsPerPage,
    paginationText,
    padding = '13px',
    pageOption = [10, 20, 30, 40, 50],
}) => {
    const totalPages =
        pageParams.rowsPerPage > 0 ? Math.ceil(pageParams.total / pageParams.rowsPerPage) : 0;

    const count = !isNaN(totalPages) && totalPages > 0 ? totalPages : 1;

    const handleRowsChange = (event: SelectChangeEvent<number>) => {
        onChangeRowsPerPage(Number(event.target.value));
    };

    const handleChangePage = (_: React.ChangeEvent<unknown>, page: number) => {

        onChangePage(page - 1);
    };

    const startRow = pageParams.page * pageParams.rowsPerPage + 1;
    const endRow = Math.min((pageParams.page + 1) * pageParams.rowsPerPage, pageParams.total);

    return (
        <Box
            padding={padding}
            display="flex"
            alignItems="center"
            fontSize="14px"
            color="#555555"
            sx={{ flex: 1, width: '100%', justifyContent: 'space-between' }}
        >
            <Box display="flex" alignItems="center" gap={2}>
                <Select
                    value={pageParams.rowsPerPage}
                    onChange={handleRowsChange}
                    input={<CustomInputBase />}
                    MenuProps={{
                        PaperProps: {
                            sx: { borderRadius: 2, marginTop: 1 },
                        },
                    }}
                >
                    {pageOption.map((value) => (
                        <MenuItem key={value} value={value} sx={{ fontSize: 14, justifyContent: 'center' }}>
                            {value}
                        </MenuItem>
                    ))}
                </Select>

                <Box component="span" whiteSpace="nowrap" textOverflow="ellipsis" overflow="hidden">
                    {paginationText ? (
                        paginationText
                    ) : (
                        <Typography variant="body2" component="span" sx={{ fontSize: 14 }}>
                            Hiển thị <b>{pageParams.total === 0 ? 0 : `${startRow}-${endRow}`}</b> /{' '}
                            {pageParams.total}
                        </Typography>
                    )}
                </Box>
            </Box>

            <StyledPagination
                count={count}
                page={pageParams.page + 1}
                defaultPage={1}
                siblingCount={1}
                boundaryCount={1}
                disabled={pageParams.total === 0}
                variant="outlined"
                shape="rounded"
                onChange={handleChangePage}
            />
        </Box>
    );
};
