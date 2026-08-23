import React from 'react';
import { Box, Typography, Select, MenuItem, SelectChangeEvent, IconButton } from '@mui/material';
import KeyboardArrowLeftIcon from '@mui/icons-material/KeyboardArrowLeft';
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';

import { classNames } from '@/shared/lib/classNames';

import styles from './TablePagination.module.scss';

interface TablePaginationProps {
    page: number;
    count: number;
    rowsPerPage: number;
    onPageChange: (page: number) => void;
    onRowsPerPageChange: (rows: number) => void;
}

export const TablePagination: React.FC<TablePaginationProps> = (props) => {
    const {
        page,
        count,
        rowsPerPage,
        onPageChange,
        onRowsPerPageChange,
    } = props;

    const pages = Array.from({ length: count }, (_, i) => i + 1);

    return (
        <Box className={styles.paginationWrapper}>
            <div className={styles.pagesGroup}>
                <IconButton
                    size="small"
                    disabled={page === 1}
                    onClick={() => onPageChange(page - 1)}
                    className={styles.arrowBtn}
                >
                    <KeyboardArrowLeftIcon fontSize="small" />
                </IconButton>

                <div className={styles.numbersGroup}>
                    {pages.map((p) => (
                        <button
                            key={p}
                            type="button"
                            className={classNames(styles.pageBtn, {
                                [styles.active]: p === page,
                            })}
                            onClick={() => onPageChange(p)}
                        >
                            {p}
                        </button>
                    ))}
                </div>

                <IconButton
                    size="small"
                    disabled={page === count}
                    onClick={() => onPageChange(page + 1)}
                    className={styles.arrowBtn}
                >
                    <KeyboardArrowRightIcon fontSize="small" />
                </IconButton>
            </div>

            <div className={styles.rowsPerPageGroup}>
                <Typography className={styles.label}>Строк на странице</Typography>
                <Select
                    value={String(rowsPerPage)}
                    onChange={(e: SelectChangeEvent) => onRowsPerPageChange(Number(e.target.value))}
                    IconComponent={KeyboardArrowDownIcon}
                    className={styles.select}
                    size="small"
                >
                    <MenuItem value={10}>10</MenuItem>
                    <MenuItem value={25}>25</MenuItem>
                    <MenuItem value={50}>50</MenuItem>
                    <MenuItem value={100}>100</MenuItem>
                </Select>
            </div>
        </Box>
    );
};