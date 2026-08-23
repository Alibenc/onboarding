import React from "react";
import {FormControl, MenuItem, Select, Typography} from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";

import styles from "..//SupplyFilters.module.scss";

interface FilterSelectProps {
    label: string;
    value: string;
    onChange: (e: SelectChangeEvent) => void;
    options: { value: string; label: string }[];
    placeholder?: string;
}

export const FilterSelect: React.FC<FilterSelectProps> = (props) => {
    const  {
        label,
            value,
            onChange,
            options,
            placeholder = 'Выбрать',
    } = props;
    return (
        <div className={styles.filterItem}>
            <Typography
                variant="body1"
                sx={{ fontWeight: 500 }}
            >
                {label}
            </Typography>
            <FormControl fullWidth size="small">
                <Select
                    displayEmpty
                    value={value}
                    onChange={onChange}
                    IconComponent={KeyboardArrowDownIcon}
                    className={styles.selectInput}
                >
                    <MenuItem value="" disabled>
                        <Typography
                            className={styles.placeholder}
                            variant="body1"
                            sx={{ fontWeight: 500 }}
                        >
                            {placeholder}
                        </Typography>
                    </MenuItem>
                    {options.map((opt) => (
                        <MenuItem key={opt.value} value={opt.value}>
                            {opt.label}
                        </MenuItem>
                    ))}
                </Select>
            </FormControl>
        </div>
    );
};