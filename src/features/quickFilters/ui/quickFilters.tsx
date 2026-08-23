import React, { useState } from 'react';
import { Chip, Stack } from '@mui/material';

export const QuickFilters: React.FC = () => {
    const [activeFilter, setActiveFilter] = useState<'first' | 'second'>('second');

    return (
        <Stack direction="row" spacing={1.5} sx={{ my: 1.5 }}>
            <Chip
                label="Фильтр первый"
                color={activeFilter === 'first' ? 'primary' : 'default'}
                onClick={() => setActiveFilter('first')}
            />

            <Chip
                label="Фильтр первый"
                color={activeFilter === 'second' ? 'primary' : 'default'}
                onClick={() => setActiveFilter('second')}
            />
        </Stack>
    );
};