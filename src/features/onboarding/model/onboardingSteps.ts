import type { Step } from 'react-joyride';

export const onboardingSteps: Step[] = [
    {
        target: 'body',
        content: 'Добро пожаловать в раздел заявки на поставку! Тут вы можете создать заявку на поставку и она появится в вашем кабинете или выгрузить уже созданные чтобы на основе них создать отгрузки',
        placement: 'center',
        // disableBeacon: true,
    },
    {
        target: '[data-tour="button-1"]',
        content: 'Нажмите на эту кнопку чтобы подтянуть актуальные заявки на поставку',
        placement: 'bottom',
        // disableBeacon: true,
    },
    {
        target: '[data-tour="button-2"]',
        content: 'Супер теперь давать создадим свою собвенную заявку на поставку!',
        placement: 'bottom',
        // disableBeacon: true,
    },
    {
        target: '[data-tour="table"]',
        content: 'Вы большой молодец! Поздравляем с освоением нового раздела, надеюсь он принесет вам много пользы!',
        placement: 'top',
        // disableBeacon: true,
    },
];