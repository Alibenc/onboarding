import { createTheme } from '@mui/material/styles';

import { typography } from "./typography";
import { buttons } from './buttons';

export const theme = createTheme({
    typography,
    components: buttons,
});