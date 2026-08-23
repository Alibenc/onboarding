import { NavLink } from 'react-router-dom';
import { Box, Button, IconButton, Avatar } from '@mui/material';
import StarIcon from '@mui/icons-material/Star';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';

import UserIcon from '@/shared/assets/icons/user.svg';
import NotificationIcon from '@/shared/assets/icons/notification.svg';
import BookIcon from '@/shared/assets/icons/book.svg';
import Logo from '@/shared/assets/logo.svg';

import NavItem from "./NavItem/NavItem";
import { navItems } from '../model/navItems';

import styles from './Header.module.scss';

export const Header = () => {
    return (
        <Box component="header" className={styles.header}>
            <Box className={styles.left}>
                <NavLink to="/" end className={styles.logo}>
                    <Logo />
                </NavLink>

                <Button
                    variant="secondary"
                    size="small"
                    startIcon={<StarIcon className={styles.star} fontSize="small" />}
                >
                    Избранное
                </Button>

                <Box component="nav" className={styles.nav}>
                    {navItems.map((item) => (
                        <NavItem
                            key={item.path}
                            path={item.path}
                            title={item.label}
                        />
                    ))}
                </Box>
            </Box>

            <Box className={styles.right}>
                <Button
                    variant="text"
                    endIcon={<KeyboardArrowDownIcon fontSize="small" />}
                    className={styles.companySelect}
                >
                    ГК ТУЗЕМУН
                </Button>

                <Box className={styles.actions}>
                    <IconButton size="small" className={styles.iconBtn} aria-label="Инструкции">
                        <BookIcon />
                    </IconButton>

                    <IconButton size="small" className={styles.iconBtn} aria-label="Уведомления">
                        <NotificationIcon />
                    </IconButton>

                    <IconButton
                        size="small"
                        className={styles.avatar}
                        aria-label="Профиль"
                    >
                        <UserIcon />
                    </IconButton>
                </Box>
            </Box>
        </Box>
    );
};