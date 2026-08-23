import { useQuery } from '@tanstack/react-query';

import { getSupplies } from '../api/supplyApi';

export const useSupplies = () => {
    return useQuery({
        queryKey: ['supplies'],
        queryFn: getSupplies,
    });
};