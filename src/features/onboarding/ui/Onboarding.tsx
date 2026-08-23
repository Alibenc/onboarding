import {
    Joyride,
    ACTIONS,
    EVENTS,
    STATUS,
} from 'react-joyride';

import type { EventData } from 'react-joyride';

import { observer } from 'mobx-react-lite';

import { onboardingStore } from '../model/onboardingStore';
import { onboardingSteps } from '../model/onboardingSteps';
import { OnboardingTooltip } from './OnboardingTooltip';
``
export const Onboarding = observer(() => {
    const handleEvent = (data: EventData) => {
        const { status, action, type } = data;

        if (type === EVENTS.STEP_AFTER) {
            if (action === ACTIONS.NEXT) {
                onboardingStore.nextStep();
            }

            if (action === ACTIONS.PREV) {
                onboardingStore.prevStep();
            }
        }

        if (type === EVENTS.TOUR_END) {
            onboardingStore.close();
        }

        if (
            status === STATUS.FINISHED ||
            status === STATUS.SKIPPED ||
            action === ACTIONS.CLOSE
        ) {
            onboardingStore.close();
        }
    };

    return (
        <Joyride
            steps={onboardingSteps}
            run={onboardingStore.isOpen}
            stepIndex={onboardingStore.currentStep - 1}
            onEvent={handleEvent}
            continuous
            tooltipComponent={OnboardingTooltip}
            styles={{
                floater: {
                    zIndex: 10000,
                },
            }}
        />
    );
});