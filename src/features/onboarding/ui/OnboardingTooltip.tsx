import type { FC } from 'react';

import type { TooltipRenderProps } from 'react-joyride';

import styles from './OnboardingTooltip.module.scss';
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import {Button} from "@mui/material";
import StarIcon from "@mui/icons-material/Star";

export const OnboardingTooltip: FC<TooltipRenderProps> = (props) => {
    const {
        step,
        index,
        size,
        backProps,
        primaryProps,
        closeProps,
    } = props;

    return (
        <div className={styles.tooltip}>
            <button
                {...closeProps}
                className={styles.close}
                type="button"
            >
                ×
            </button>

            <div className={styles.content}>
                {step.content}
            </div>

            <div className={styles.bottom}>
                <div className={styles.step}>
                    Шаг {index + 1} из {size}
                </div>
                <div className={styles.actions}>
                    <Button
                        {...backProps}
                        variant="secondary"
                        size="small"
                    >
                        Назад
                    </Button>

                    <Button
                        {...primaryProps}
                        variant="contained"
                        size="small"
                        className={styles.next}
                    >
                        {index === size - 1 ? 'Завершить' : 'Далее'}
                    </Button>
                </div>
            </div>

        </div>
    );
};