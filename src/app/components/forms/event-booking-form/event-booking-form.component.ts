import { Component, computed, TemplateRef, viewChild } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { SignalControl } from '../../../core/forms/signal-control';
import { SignalGroup } from '../../../core/forms/signal-group';
import { InputValidators } from '../../base/input/input.validators';
import { SelectValidators } from '../../base/select/select.validators';
import { StepperComponent } from '../../stepper/stepper.component';
import { StepConfig } from '../../stepper/stepper.types';
import { SelectComponent } from '../../base/select/select.component';
import { InputComponent } from '../../base/input/input.component';

@Component({
    selector: 'app-event-booking-form',
    standalone: true,
    imports: [
        StepperComponent,
        SelectComponent,
        InputComponent,
        JsonPipe
    ],
    templateUrl: './event-booking-form.component.html',
    styleUrl: './event-booking-form.component.scss'
})
export class EventBookingFormComponent {
    step1Template = viewChild.required<TemplateRef<any>>('step1Template');
    step2Template = viewChild.required<TemplateRef<any>>('step2Template');
    summaryTemplate = viewChild.required<TemplateRef<any>>('summaryTemplate');

    // Step 1: Attendee
    attendeeGroup = new SignalGroup({
        name: new SignalControl<string>('', [InputValidators.required]),
        email: new SignalControl<string>('', [InputValidators.required, InputValidators.email])
    });

    // Step 2: Tickets
    ticketGroup = new SignalGroup({
        type: new SignalControl<string>('', [SelectValidators.required]),
        quantity: new SignalControl<string>('1', [InputValidators.required, InputValidators.pattern(/^[1-9][0-9]*$/)])
    });

    ticketOptions = [
        { label: 'General Admission ($50)', value: 'general' },
        { label: 'VIP ($150)', value: 'vip' },
        { label: 'Student ($25)', value: 'student' }
    ];

    // Computed Summary
    summary = computed(() => ({
        attendee: this.attendeeGroup.value(),
        tickets: this.ticketGroup.value()
    }));

    get steps(): StepConfig[] {
        return [
            { label: 'Attendee Info', isValid: this.attendeeGroup.isValid, validationGroup: this.attendeeGroup, content: this.step1Template() },
            { label: 'Select Tickets', isValid: this.ticketGroup.isValid, validationGroup: this.ticketGroup, content: this.step2Template() },
            { label: 'Confirm', content: this.summaryTemplate() }
        ];
    }

    resetForms() {
        console.log('Booking reset');
        this.attendeeGroup.get('name').setValue('');
        this.attendeeGroup.get('email').setValue('');
        this.ticketGroup.get('type').setValue('');
        this.ticketGroup.get('quantity').setValue('1');
    }
}
