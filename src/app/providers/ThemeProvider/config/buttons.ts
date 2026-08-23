import { Components, Theme } from '@mui/material/styles';

import '@mui/material/Button';
import '@mui/material/IconButton';


declare module '@mui/material/Button' {
    interface ButtonPropsVariantOverrides {
        contained: true;
        secondary: true;
        secondaryRed: true;
    }
}

declare module '@mui/material/IconButton' {
    interface IconButtonPropsColorOverrides {
        filled: true;
        outlined: true;
    }
}

export const buttons: Components<Theme> = {
    MuiButton: {
        defaultProps: {
            disableRipple: true,
        },
        styleOverrides: {
            root: {
                textTransform: 'none',
                borderRadius: '8px',
                fontWeight: 500,
                boxShadow: 'none',
                '&:hover': {
                    boxShadow: 'none',
                },
            },
            sizeMedium: { // Default size
                height: '40px',
                padding: '8px 16px',
                fontSize: '14px',
                minWidth: '140px',
            },
            sizeSmall: { // Small size
                height: '32px',
                padding: '10px 12px',
                fontSize: '13px',
                minWidth: '100px',
            },
        },
        variants: [
            {
                props: { variant: 'contained' }, // Main / Primary
                style: {
                    backgroundColor: '#429EFF',
                    color: '#ffffff',
                    '&:hover': {
                        backgroundColor: '#007AFF',
                    },
                    '&:active': {
                        backgroundColor: '#2480E1',
                    },
                },
            },
            {
                props: { variant: 'secondary' }, // Secondary Default
                style: {
                    backgroundColor: '#ffffff',
                    color: '#1e293b',
                    border: '1px solid #e2e8f0',
                    transition: 'all 0.3s ease 0s',
                    '&:hover': {
                        borderColor: '#429EFF',
                        color: '#429EFF',
                    },
                    '&:active': {
                        borderColor: '#2E8AEB',
                        color: '#2E8AEB',
                        backgroundColor: 'transparent',
                    },
                },
            },
            {
                props: { variant: 'secondaryRed' },
                style: {
                    backgroundColor: '#ffffff',
                    color: '#ef4444',
                    border: '1px solid #fca5a5',
                    '&:hover': {
                        backgroundColor: '#fef2f2',
                        borderColor: '#f87171',
                    },
                    '&:active': {
                        backgroundColor: '#ffe4e6',
                    },
                },
            },
        ],
    },

    MuiIconButton: {
        defaultProps: {
            disableRipple: true,
            color: 'filled',
        },

        styleOverrides: {
            root: {
                borderRadius: '8px',
                transition: 'all 0.15s ease-in-out',
            },

            sizeMedium: {
                width: '46px',
                height: '46px',
            },
        },

        variants: [
            {
                props: {
                    color: 'outlined',
                },
                style: {
                    backgroundColor: '#ffffff',
                    border: '1px solid #e2e8f0',
                    color: '#64748b',

                    '&:hover': {
                        backgroundColor: '#f8fafc',
                        borderColor: '#cbd5e1',
                        color: '#334155',
                    },

                    '&:active': {
                        backgroundColor: '#f1f5f9',
                    },
                },
            },

            {
                props: {
                    color: 'filled',
                },
                style: {
                    backgroundColor: '#EAF5FF',
                    color: '#35373A',

                    '&:hover': {
                        backgroundColor: '#dbeafe',
                        borderColor: '#60a5fa',
                    },

                    '&:active': {
                        backgroundColor: '#bfdbfe',
                    },
                },
            },
        ],
    },

    MuiChip: {
        defaultProps: {
            clickable: true,
        },
        styleOverrides: {
            root: {
                borderRadius: '100px',
                minWidth: '200px',
                height: '32px',
                fontSize: '13px',
                fontWeight: 500,
                padding: '0 12px',
                transition: 'all 0.15s ease-in-out',
            },
        },
        variants: [
            {
                props: { color: 'default' },
                style: {
                    backgroundColor: '#DCE7F1',
                    color: '#8496AF',
                    '&:hover': {
                        backgroundColor: '#429EFF',
                        color: '#ffffff',
                    },
                },
            },
            {
                props: { color: 'primary' },
                style: {
                    backgroundColor: '#429EFF',
                    color: '#ffffff',
                },
            },
        ],
    },
}