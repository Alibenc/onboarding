import React, { useState } from 'react';
import {
    Box,
    Table,
    TableBody,
    TableContainer,
} from '@mui/material';

import { TablePagination } from './TablePagination/TablePagination';
import { SupplyTableHead } from "@/widgets/SuppliesTable/ui/SupplyTableHead";
import { SupplyTableRow } from "@/widgets/SuppliesTable/ui/SupplyTableRow";

import { useSupplies } from '@/entities/supply';

import styles from './SuppliesTable.module.scss';

export const SuppliesTable: React.FC = () => {
    const {
        data: supplies,
        isLoading,
        isError,
    } = useSupplies();

    const [page, setPage] = useState(1);
    const [rowsPerPage, setRowsPerPage] = useState(50);

    if (isLoading) {
        return <div>Загрузка...</div>;
    }

    if (isError) {
        return <div>Ошибка загрузки</div>;
    }

    return (
        <Box className={styles.tableWrapper}>
            <TableContainer data-tour="table" className={styles.container}>
                <Table className={styles.table} size="small">
                    <SupplyTableHead/>

                    <TableBody>
                        {supplies?.map((row) => (
                            <SupplyTableRow key={row.id} row={row}/>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>

            <TablePagination
                page={page}
                count={5}
                rowsPerPage={rowsPerPage}
                onPageChange={(p) => setPage(p)}
                onRowsPerPageChange={(r) => setRowsPerPage(r)}
            />
        </Box>
    );
};