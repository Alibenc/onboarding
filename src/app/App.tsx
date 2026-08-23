import { AppRouter } from '@/app/providers/RouterProvider';
import { BaseLayout } from '@/app/layouts/BaseLayout';

const App = () => {
    return (
        <BaseLayout>
            <AppRouter/>
        </BaseLayout>
    );
};

export default App;