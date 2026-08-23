import { classNames } from "@/shared/lib/classNames";
import styles from "@/widgets/Header/ui/Header.module.scss";
import { Typography } from "@mui/material";
import { NavLink } from "react-router-dom";
import React from "react";

interface NavItemProps {
    title: string;
    path: string;
}

const NavItem: React.FC<NavItemProps> = ({ title, path }) => {
    return (
        <NavLink
            to={path}
            className={({ isActive }) =>
                classNames(styles.navLink, {
                    [styles.active]: isActive,
                })
            }
        >
            <Typography
                variant="body1"
                sx={{ fontWeight: 500 }}
            >
                {title}
            </Typography>
        </NavLink>
    )
}

export default NavItem;