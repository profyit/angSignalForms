import { Component, computed, TemplateRef, viewChild } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { SignalControl } from '../../../core/forms/signal-control';
import { SignalGroup } from '../../../core/forms/signal-group';
import { InputValidators } from '../../base/input/input.validators';
import { FileValidators } from '../../base/file/file.validators';
import { CompositeOneComponent } from '../../composite/composite-one/composite-one.component';
import { CompositeTwoComponent } from '../../composite/composite-two/composite-two.component';
import { StepperComponent } from '../../stepper/stepper.component';
import { StepConfig } from '../../stepper/stepper.types';

@Component({
    selector: 'app-registration-form',
    standalone: true,
    imports: [
        CompositeOneComponent,
        CompositeTwoComponent,
        StepperComponent,
        JsonPipe
    ],
    templateUrl: './registration-form.component.html',
    styleUrl: './registration-form.component.scss'
})
export class RegistrationFormComponent {
    step1Template = viewChild.required<TemplateRef<any>>('step1Template');
    step2Template = viewChild.required<TemplateRef<any>>('step2Template');
    summaryTemplate = viewChild.required<TemplateRef<any>>('summaryTemplate');

    // Step 1 Form Group
    stepOneGroup = new SignalGroup({
        fullName: new SignalControl<string>('', [InputValidators.required, InputValidators.minLength(3)]),
        email: new SignalControl<string>('', [InputValidators.required, InputValidators.email]),
        country: new SignalControl<string>('', [InputValidators.required])
    });

    // Step 2 Form Group
    stepTwoGroup = new SignalGroup({
        contactMethod: new SignalControl<string>('', [InputValidators.required]),
        phone: new SignalControl<string>('', [InputValidators.required, InputValidators.pattern(/^\+?[0-9]{10,15}$/)]),
        password: new SignalControl<string>('', [InputValidators.required, InputValidators.minLength(8)]),
        resume: new SignalControl<File | null>(null, [FileValidators.required])
    });

    // Computed Summary
    summary = computed(() => ({
        personal: this.stepOneGroup.value(),
        preferences: {
            ...this.stepTwoGroup.value(),
            resume: this.stepTwoGroup.value().resume?.name
        }
    }));

    get steps(): StepConfig[] {
        return [
            { label: 'Personal Details', isValid: this.stepOneGroup.isValid, validationGroup: this.stepOneGroup, content: this.step1Template() },
            { label: 'Preferences', isValid: this.stepTwoGroup.isValid, validationGroup: this.stepTwoGroup, content: this.step2Template() },
            { label: 'Done', content: this.summaryTemplate() }
        ];
    }

    resetForms() {
        // Reset logic would go here. 
        // Since we re-instantiate groups in constructor, simpler for now is just to "reset" values manually or reload
        // For this demo, we'll just log
        console.log('Form reset');
        // In a real app we'd reset the signals
        this.stepOneGroup.get('fullName').setValue('');
        this.stepOneGroup.get('email').setValue('');
        this.stepOneGroup.get('country').setValue('');
        this.stepOneGroup.get('fullName').touched.set(false);
        // ... etc
    }
}
