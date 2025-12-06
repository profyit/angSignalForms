import { Component, input, output } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { MatStepperModule } from '@angular/material/stepper';
import { MatButtonModule } from '@angular/material/button';
import { StepConfig } from './stepper.types';

@Component({
  selector: 'app-stepper',
  standalone: true,
  imports: [
    MatStepperModule,
    MatButtonModule,
    NgTemplateOutlet
  ],
  templateUrl: './stepper.component.html',
  styleUrl: './stepper.component.scss'
})
export class StepperComponent {
  steps = input.required<StepConfig[]>();
  onReset = output<void>();

  onNext(step: StepConfig, stepper: any) {
    if (step.isValid && !step.isValid()!) {
      if (step.validationGroup) {
        step.validationGroup.markAllAsTouched();
      }
      return;
    }
    stepper.next();
  }
}