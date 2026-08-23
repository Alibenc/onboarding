import { TableCell, TableHead, TableRow } from "@mui/material";
import FilterListIcon from '@mui/icons-material/FilterList';

import styles from "./SuppliesTable.module.scss";

export const SupplyTableHead = () => {
    return(
        <TableHead className={styles.head}>
            <TableRow>
                <TableCell colSpan={1}>
                    <div className={styles.headCell}>№ <FilterListIcon className={styles.sortIcon} /></div>
                </TableCell>
                <TableCell>
                    <div className={styles.headCell}>ДАТА <FilterListIcon className={styles.sortIcon} /></div>
                </TableCell>
                <TableCell>
                    <div className={styles.headCell}>ОРГАНИЗАЦИЯ <FilterListIcon className={styles.sortIcon} /></div>
                </TableCell>
                <TableCell>
                    <div className={styles.headCell}>КОНТРАГЕНТ <FilterListIcon className={styles.sortIcon} /></div>
                </TableCell>
                <TableCell>
                    <div className={styles.headCell}>№ ПОСТАВКИ <FilterListIcon className={styles.sortIcon} /></div>
                </TableCell>
                <TableCell>
                    <div className={styles.headCell}>КОЛ-ВО <FilterListIcon className={styles.sortIcon} /></div>
                </TableCell>
                <TableCell>
                    <div className={styles.headCell}>СТАТУС <FilterListIcon className={styles.sortIcon} /></div>
                </TableCell>
                <TableCell>
                    <div className={styles.headCell}>ДАТА ПРИЕМКИ <FilterListIcon className={styles.sortIcon} /></div>
                </TableCell>
                <TableCell>
                    <div className={styles.headCell}>СУММА <FilterListIcon className={styles.sortIcon} /></div>
                </TableCell>
                <TableCell>
                    <div className={styles.headCell}>КОММЕНТАРИЙ <FilterListIcon className={styles.sortIcon} /></div>
                </TableCell>
            </TableRow>
        </TableHead>
    )
}