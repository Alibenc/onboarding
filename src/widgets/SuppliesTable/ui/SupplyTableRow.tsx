import { FC } from 'react';
import {
    TableCell,
    TableRow,
    Chip,
    Typography,
} from '@mui/material';

import type { Supply } from '@/entities/supply';

import styles from "./SuppliesTable.module.scss";

interface SupplyRowProps {
    row: Supply,
}

export const SupplyTableRow: FC<SupplyRowProps> = ({row}) => {
    return (
        <TableRow key={row.id} className={styles.row}>
            <TableCell className={styles.mutedText}>{row.number}</TableCell>
            <TableCell>
                <span className={styles.mainText}>{row.date}</span>
                <span className={styles.mutedText}> | </span>
                <span className={styles.mainText}>{row.time}</span>
            </TableCell>
            <TableCell>{row.organization}</TableCell>
            <TableCell>{row.counterparty}</TableCell>
            <TableCell>{row.supplyNumber}</TableCell>
            <TableCell>
                <div className={styles.quantity}>{row.quantity}</div>
            </TableCell>
            <TableCell>
                <div className={styles.statusCell}>
                    {row.status === 'accepted' ? (
                        <Chip label="Принят без расхождений" className={styles.statusSuccess} size="small" />
                    ) : (
                        <Chip label="Не зарезервирован" className={styles.statusError} size="small" />
                    )}
                </div>
            </TableCell>
            <TableCell>
                {row.receiptDate ? (
                    <div>
                        <div className={styles.dateTimeRow}>
                            <span className={styles.mutedText}>{row.receiptDate}</span>
                            |
                            <span className={styles.mutedText}>{row.receiptTime}</span>
                        </div>
                        <Typography variant="caption">
                            Время доставки: {row.deliveryTime}
                        </Typography>
                    </div>
                ) : null}
            </TableCell>
            <TableCell>{row.sum}</TableCell>
            <TableCell className={styles.mutedText}>{row.comment}</TableCell>
        </TableRow>
    )
}