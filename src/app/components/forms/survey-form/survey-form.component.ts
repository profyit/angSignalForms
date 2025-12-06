import { Component, computed, TemplateRef, viewChild } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { SignalControl } from '../../../core/forms/signal-control';
import { SignalGroup } from '../../../core/forms/signal-group';
import { InputValidators } from '../../base/input/input.validators';
import { SelectValidators } from '../../base/select/select.validators';
import { RadioValidators } from '../../base/radio/radio.validators';
import { StepperComponent } from '../../stepper/stepper.component';
import { StepConfig } from '../../stepper/stepper.types';
import { RadioComponent } from '../../base/radio/radio.component';
import { SelectComponent } from '../../base/select/select.component';
import { InputComponent } from '../../base/input/input.component';

@Component({
    selector: 'app-survey-form',
    standalone: true,
    imports: [
        StepperComponent,
        RadioComponent,
        SelectComponent,
        InputComponent,
        JsonPipe
    ],
    templateUrl: './survey-form.component.html',
    styleUrl: './survey-form.component.scss'
})
export class SurveyFormComponent {
    step1Template = viewChild.required<TemplateRef<any>>('step1Template');
    step2Template = viewChild.required<TemplateRef<any>>('step2Template');
    summaryTemplate = viewChild.required<TemplateRef<any>>('summaryTemplate');

    // Step 1: Experience
    experienceGroup = new SignalGroup({
        rating: new SignalControl<string>('', [RadioValidators.required]),
        frequency: new SignalControl<string>('', [SelectValidators.required])
    });

    // Step 2: Feedback
    feedbackGroup = new SignalGroup({
        comments: new SignalControl<string>('', [InputValidators.required, InputValidators.minLength(10)]),
        recommend: new SignalControl<string>('', [RadioValidators.required])
    });

    // Options
    ratingOptions = [
        { label: 'Excellent', value: '5' },
        { label: 'Good', value: '4' },
        { label: 'Average', value: '3' },
        { label: 'Poor', value: '2' },
        { label: 'Terrible', value: '1' }
    ];

    frequencyOptions = [
        { label: 'Daily', value: 'daily' },
        { label: 'Weekly', value: 'weekly' },
        { label: 'Monthly', value: 'monthly' },
        { label: 'Rarely', value: 'rarely' }
    ];

    recommendOptions = [
        { label: 'Yes', value: 'yes' },
        { label: 'No', value: 'no' }
    ];

    // Computed Summary
    summary = computed(() => ({
        experience: this.experienceGroup.value(),
        feedback: this.feedbackGroup.value()
    }));

    get steps(): StepConfig[] {
        return [
            { label: 'Experience', isValid: this.experienceGroup.isValid, validationGroup: this.experienceGroup, content: this.step1Template() },
            { label: 'Feedback', isValid: this.feedbackGroup.isValid, validationGroup: this.feedbackGroup, content: this.step2Template() },
            { label: 'Submit', content: this.summaryTemplate() }
        ];
    }

    resetForms() {
        console.log('Survey reset');
        // Simplified reset for demo
        this.experienceGroup.get('rating').setValue('');
        this.experienceGroup.get('frequency').setValue('');
        this.feedbackGroup.get('comments').setValue('');
        this.feedbackGroup.get('recommend').setValue('');
    }
}
