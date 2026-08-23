import React from 'react';
import { Box, Typography } from '@mui/material';

import { SuppliesToolbar } from '@/widgets/SuppliesToolbar';
import { SupplyFilter } from '@/features/supplyFilter';
import { QuickFilters } from '@/features/quickFilters';
import { SuppliesTable } from '@/widgets/SuppliesTable';

import styles from './SuppliesPage.module.scss';
import {Onboarding} from "@/features/onboarding/";

export const SuppliesPage: React.FC = () => {
    return (
        <Box>
            <Box className={styles.tabHeader}>
                <Typography
                    variant="subtitle1"
                    sx={{ fontWeight: 700 }}
                >
                    Заявки на поставку
                </Typography>
            </Box>

            <Box className={styles.mainContent}>
                <SuppliesToolbar />
                <SupplyFilter />
                <QuickFilters />
                <SuppliesTable />
            </Box>
            <Onboarding/>
        </Box>
    );
};