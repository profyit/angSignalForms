import { TemplateRef, Signal } from '@angular/core';
import { SignalGroup } from '../../core/forms/signal-group';

export interface StepConfig {
    label: string;
    isValid?: Signal<boolean>; // Optional for steps that are always valid or don't have form groups
    validationGroup?: SignalGroup<any>;
    content: TemplateRef<any>;
}
