import React from 'react';
import { Switch as MuiSwitch, SwitchProps as MuiSwitchProps, styled } from '@mui/material';

export interface SwitchProps extends MuiSwitchProps {
}

const StyledSwitch = styled(MuiSwitch)(({ theme }) => ({
    width: 44, // Slightly wider for modern look matched to image
    height: 24,
    padding: 0,
    display: 'flex',
    '& .MuiSwitch-switchBase': {
        padding: 2,
        '&.Mui-checked': {
            transform: 'translateX(20px)',
            color: '#fff',
            '& + .MuiSwitch-track': {
                opacity: 1,
                backgroundColor: '#0078D4', // Match blue color
            },
        },
    },
    '& .MuiSwitch-thumb': {
        boxShadow: '0 2px 4px 0 rgb(0 35 11 / 20%)',
        width: 20,
        height: 20,
        borderRadius: 10,
        transition: theme.transitions.create(['width'], {
            duration: 200,
        }),
    },
    '& .MuiSwitch-track': {
        borderRadius: 24 / 2,
        opacity: 1,
        backgroundColor: 'rgba(0,0,0,.25)',
        boxSizing: 'border-box',
    },
}));

export const Switch: React.FC<SwitchProps> = (props) => {
    return <StyledSwitch {...props} />;
};
