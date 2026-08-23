import type { FC } from 'react';
import { Link } from 'react-router-dom';

interface MainPageProps {
    className?: string;
}

export const MainPage: FC<MainPageProps> = ({ className = '' }) => {
    return(
        <div>
            mainPage
            <h1>Перейдите на страницу <Link to={'onboarding'}>Склад</Link></h1>
        </div>
    )
}