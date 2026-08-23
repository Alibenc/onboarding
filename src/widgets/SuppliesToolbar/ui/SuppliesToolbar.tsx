import React from 'react';
import { Box, Button, IconButton, Stack } from '@mui/material';

import DownloadIcon from '@/shared/assets/icons/download.svg';
import PlusIcon from '@/shared/assets/icons/plus.svg';
import BookMarkIcon from '@/shared/assets/icons/bookmark.svg';
import EraseIcon from '@/shared/assets/icons/erase.svg';
import SearchIcon from '@/shared/assets/icons/search.svg';
import SettingIcon from '@/shared/assets/icons/setting.svg';

import styles from './SuppliesToolbar.module.scss';

export const SuppliesToolbar: React.FC = () => {
    return (
        <Box className={styles.toolbar}>
            <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                <Button
                    variant="contained"
                    className={styles.filterToggleBtn}
                >
                    Фильтр
                </Button>

                <IconButton>
                    <BookMarkIcon />
                </IconButton>

                <IconButton>
                    <EraseIcon />
                </IconButton>

                <IconButton>
                    <SearchIcon />
                </IconButton>
            </Stack>

            <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
                <Button
                    variant="contained"
                    startIcon={<DownloadIcon />}
                    className={styles.apiBtn}
                    data-tour="button-1"
                >
                    Загрузить по API
                </Button>

                <Button
                    variant="contained"
                    startIcon={<PlusIcon />}
                    className={styles.createBtn}
                    data-tour="button-2"
                >
                    Заявка на поставку
                </Button>

                <IconButton color="outlined" >
                    <SettingIcon />
                </IconButton>
            </Stack>
        </Box>
    );
};