import type { Supply } from '../model/types';

import { mockSupplies } from './mockSupplies';

export const getSupplies = async (): Promise<Supply[]> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(mockSupplies);
        }, 1000);
    });
};