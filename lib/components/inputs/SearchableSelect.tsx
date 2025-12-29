import React, { useState, useMemo, useRef } from "react";
import {
    Box,
    TextField,
    Popover,
    InputAdornment,
    Typography,
    styled,
    Checkbox
} from "@mui/material";

// Styled Components
const SelectTrigger = styled(Box, {
    shouldForwardProp: (prop) => prop !== 'isOpen' && prop !== 'disabled' && prop !== 'width'
})<{ isOpen?: boolean; disabled?: boolean; width?: string | number }>(({ theme, isOpen, disabled, width }) => ({
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "4px 12px",
    backgroundColor: disabled ? "#f5f5f5" : "#fff",
    border: `1px solid ${isOpen ? theme.palette.primary.main : "#d9d9d9"}`,
    borderRadius: '8px',
    cursor: disabled ? "not-allowed" : "pointer",
    minWidth: 200,
    width: width || "auto",
    height: 40, // Match standard input height
    boxShadow: isOpen ? `0 0 0 2px ${theme.palette.primary.light}33` : "none",
    opacity: disabled ? 0.6 : 1,
    transition: "all 0.2s",
    "&:hover": {
        borderColor: !disabled && theme.palette.primary.main,
    },
}));

const SearchBox = styled(Box)(() => ({
    padding: "8px",
    borderBottom: "1px solid #f0f0f0",
}));

const OptionItem = styled(Box, {
    shouldForwardProp: (prop) => prop !== 'isSelected'
})<{ isSelected?: boolean }>(({ isSelected }) => ({
    padding: "8px 12px",
    cursor: "pointer",
    fontSize: 14,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: isSelected ? "#e6f7ff" : "transparent",
    "&:hover": {
        backgroundColor: isSelected ? "#bae7ff" : "#f5f5f5",
    },
    color: "#333",
}));

export interface SearchableSelectOption {
    label: string;
    value: string | number;
}

export interface SearchableSelectProps {
    options: SearchableSelectOption[];
    value: string | number | (string | number)[] | null;
    onChange: (value: any) => void;
    placeholder?: string;
    searchPlaceholder?: string;
    allOptionLabel?: string;
    width?: number | string;
    disabled?: boolean;
    multiple?: boolean;
}

export const SearchableSelect: React.FC<SearchableSelectProps> = ({
    options,
    value,
    onChange,
    placeholder = "Chọn...",
    searchPlaceholder = "Tìm kiếm...",
    allOptionLabel = "Tất cả",
    width,
    disabled = false,
    multiple = false,
}) => {
    const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
    const [searchText, setSearchText] = useState("");
    const triggerRef = useRef<HTMLDivElement>(null);

    const open = Boolean(anchorEl);

    const handleClick = () => {
        if (!disabled) {
            setAnchorEl(triggerRef.current);
        }
    };

    const handleClose = () => {
        setAnchorEl(null);
        setSearchText("");
    };

    const handleSelect = (selectedValue: string | number | null) => {
        if (multiple) {
            // Multi-select logic
            let newValue: (string | number)[] = Array.isArray(value) ? [...value] : [];

            if (selectedValue === null) {
                // If "All" is selected in multi-mode, maybe clear? or select all?
                // Usually "All" label in single mode maps to null. 
                // Let's assume selecting "All" clears selection or behaves as reset.
                newValue = [];
            } else {
                const index = newValue.indexOf(selectedValue);
                if (index > -1) {
                    newValue.splice(index, 1);
                } else {
                    newValue.push(selectedValue);
                }
            }
            onChange(newValue);
            // Don't close on selection in multi mode
        } else {
            // Single select logic
            onChange(selectedValue);
            handleClose();
        }
    };

    // Filter options based on search text
    const filteredOptions = useMemo(() => {
        if (!searchText) return options;
        const lowerSearch = searchText.toLowerCase();
        return options.filter((option) =>
            option.label.toLowerCase().includes(lowerSearch)
        );
    }, [options, searchText]);

    // Get display label
    const displayLabel = useMemo(() => {
        if (multiple) {
            if (!Array.isArray(value) || value.length === 0) return placeholder;

            // If many items, show count? Or join labels?
            // Let's join first 2 and show +N if more
            const selectedOptions = options.filter(opt => (value as (string | number)[]).includes(opt.value));

            if (selectedOptions.length === 0) return placeholder;

            if (selectedOptions.length <= 2) {
                return selectedOptions.map(o => o.label).join(", ");
            }
            return `${selectedOptions.slice(0, 2).map(o => o.label).join(", ")} (+${selectedOptions.length - 2})`;
        } else {
            if (value === null || value === "") return allOptionLabel;
            const selectedOption = options.find((opt) => opt.value === value);
            return selectedOption ? selectedOption.label : allOptionLabel;
        }
    }, [value, options, allOptionLabel, multiple, placeholder]);

    return (
        <>
            <SelectTrigger
                ref={triggerRef}
                onClick={handleClick}
                isOpen={open}
                disabled={disabled}
                width={width}
            >
                <Typography noWrap sx={{ fontSize: 14, color: '#333', maxWidth: 'calc(100% - 24px)' }}>
                    {displayLabel}
                </Typography>
                <i className="fas fa-chevron-down" style={{ fontSize: 20, color: "#999" }} />
            </SelectTrigger>

            <Popover
                open={open}
                anchorEl={anchorEl}
                onClose={handleClose}
                anchorOrigin={{
                    vertical: "bottom",
                    horizontal: "left",
                }}
                transformOrigin={{
                    vertical: "top",
                    horizontal: "left",
                }}
                PaperProps={{
                    sx: {
                        marginTop: 1,
                        borderRadius: '8px',
                        width: triggerRef.current?.offsetWidth || 200,
                        maxHeight: 320,
                        display: 'flex',
                        flexDirection: 'column'
                    }
                }}
            >
                {/* Search Box */}
                <SearchBox>
                    <TextField
                        fullWidth
                        size="small"
                        placeholder={searchPlaceholder}
                        value={searchText}
                        onChange={(e) => setSearchText(e.target.value)}
                        autoFocus
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <i className="fas fa-magnifying-glass" style={{ fontSize: 16, color: "#999", marginRight: 8 }} />
                                </InputAdornment>
                            ),
                            sx: {
                                borderRadius: '8px',
                                fontSize: 14,
                                backgroundColor: '#f9f9f9',
                                '& fieldset': { border: 'none' }
                            }
                        }}
                    />
                </SearchBox>

                {/* Options List */}
                <Box sx={{ overflowY: "auto", flex: 1, py: 0.5 }}>
                    {/* "All" option - Only show for Single Select roughly equivalent to "Deselect" */}
                    {!multiple && (
                        <OptionItem
                            isSelected={value === null || value === ""}
                            onClick={() => handleSelect(null)}
                        >
                            <span>{allOptionLabel}</span>
                            {(value === null || value === "") && (
                                <i className="fas fa-check" style={{ fontSize: 16, color: "#1890ff" }} />
                            )}
                        </OptionItem>
                    )}

                    {filteredOptions.length > 0 ? (
                        filteredOptions.map((option) => {
                            const isSelected = multiple
                                ? Array.isArray(value) && (value as any[]).includes(option.value)
                                : value === option.value;

                            return (
                                <OptionItem
                                    key={option.value}
                                    isSelected={isSelected}
                                    onClick={() => handleSelect(option.value)}
                                >
                                    <Box display="flex" alignItems="center" gap={1}>
                                        {multiple && (
                                            <Checkbox
                                                checked={isSelected}
                                                size="small"
                                                sx={{ padding: 0 }}
                                            />
                                        )}
                                        <span>{option.label}</span>
                                    </Box>
                                    {!multiple && isSelected && (
                                        <i className="fas fa-check" style={{ fontSize: 16, color: "#1890ff" }} />
                                    )}
                                </OptionItem>
                            );
                        })
                    ) : (
                        <Typography sx={{ padding: 2, textAlign: 'center', color: '#999', fontSize: 14 }}>
                            Không tìm thấy kết quả
                        </Typography>
                    )}
                </Box>
            </Popover>
        </>
    );
};
