import { makeAutoObservable } from 'mobx';

class OnboardingStore {
    currentStep = 1;
    isOpen = true;

    constructor() {
        makeAutoObservable(this);
    }

    nextStep() {
        if (this.currentStep === 4) {
            this.currentStep = 1;
            return;
        }

        this.currentStep += 1;
    }

    prevStep() {
        if (this.currentStep >= 1) {
            this.currentStep -= 1;
        }
    }

    close() {
        this.isOpen = false;
    }

    open() {
        this.isOpen = true;
        this.currentStep = 1;
    }
}

export const onboardingStore = new OnboardingStore();