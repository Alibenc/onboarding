import React from 'react';

import { MainPage } from '@/pages/MainPage';
import { SuppliesPage } from '@/pages/SuppliesPage';

import type { RouteProps } from 'react-router-dom';

export enum AppRoutes {
    MAIN = 'main',
    SUPPLIES = 'supplies',
}

export const RoutePath: Record<AppRoutes, string> = {
    [AppRoutes.MAIN]: '/',
    [AppRoutes.SUPPLIES]: '/onboarding',
};

export const routeConfig: Record<AppRoutes, RouteProps> = {
    [AppRoutes.MAIN]: {
        path: RoutePath.main,
        element: <MainPage />,
    },
    [AppRoutes.SUPPLIES]: {
        path: RoutePath.supplies,
        element: <SuppliesPage />,
    },
};
