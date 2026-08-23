import { Route, Routes } from 'react-router-dom';

import { routeConfig } from '@/shared/config/routeConfig/routeConfig';

import type { FC } from 'react';

const AppRouter: FC = () => (
    <Routes>
        {Object.values(routeConfig).map(({ path, element }) => (
            <Route
                key={path}
                element={<div className="page-wrapper">{element}</div>}
                path={path}
            />
        ))}
    </Routes>
);

export default AppRouter;
