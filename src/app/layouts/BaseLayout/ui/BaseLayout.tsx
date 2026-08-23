import React, { PropsWithChildren } from 'react';
import { Header } from '@/widgets/Header';
import styles from './BaseLayout.module.scss';


export const BaseLayout: React.FC<PropsWithChildren> = ({ children }) => {
    return (
        <div className={styles.layout}>
            <Header />
            <main className={styles.content}>
                {children}
            </main>
        </div>
    );
};