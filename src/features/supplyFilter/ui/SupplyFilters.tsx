import React, { useState } from 'react';
import {
    Box,
    FormControl,
    Typography,
    Select,
    MenuItem,
} from '@mui/material';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';

import { FilterSelect } from './FilterSelect/FilterSelect';

import styles from './SupplyFilters.module.scss';

export const SupplyFilter: React.FC = () => {
    const [counterparty, setCounterparty] = useState('');
    const [organization, setOrganization] = useState('');

    return (
        <Box className={styles.filterContainer}>
            <div className={styles.grid}>
                <div className={styles.filterItem}>
                    <Typography className={styles.label}>Дата</Typography>
                    <FormControl fullWidth size="small">
                        <Select
                            displayEmpty
                            value="range"
                            IconComponent={KeyboardArrowDownIcon}
                            className={styles.selectInput}
                        >
                            <MenuItem value="range">01.01.2025 - 31.01.2025</MenuItem>
                        </Select>
                    </FormControl>
                </div>

                <FilterSelect
                    label="Контрагент"
                    value={counterparty}
                    onChange={(e) => setCounterparty(e.target.value)}
                    options={[{ value: '1', label: 'ИП Иванов' }]}
                />
                <FilterSelect
                    label="Организация"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    options={[{ value: '1', label: 'ООО "Вектор"' }]}
                />
                <FilterSelect
                    label="Товар"
                    value=""
                    onChange={() => {}}
                    options={[]}
                />
                <FilterSelect
                    label="Склад отправителя"
                    value=""
                    onChange={() => {}}
                    options={[]}
                    placeholder="Выбрать склад"
                />

                <FilterSelect
                    label="№ поставки"
                    value=""
                    onChange={() => {}}
                    options={[]}
                />
                <FilterSelect
                    label="Способ доставки"
                    value=""
                    onChange={() => {}}
                    options={[]}
                />
                <FilterSelect
                    label="Статус операции"
                    value=""
                    onChange={() => {}}
                    options={[]}
                />
                <FilterSelect
                    label="Склад получателя"
                    value=""
                    onChange={() => {}}
                    options={[]}
                />
                <FilterSelect
                    label="Проведено"
                    value=""
                    onChange={() => {}}
                    options={[]}
                />
            </div>
        </Box>
    );
};