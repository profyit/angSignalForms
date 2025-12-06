import { Component, input } from '@angular/core';
import { MatRadioModule } from '@angular/material/radio';
import { SignalControl } from '../../../core/forms/signal-control';

@Component({
  selector: 'app-radio',
  standalone: true,
  imports: [MatRadioModule],
  templateUrl: './radio.component.html',
  styleUrl: './radio.component.scss'
})
export class RadioComponent {
  label = input.required<string>();
  options = input.required<{ label: string, value: any }[]>();
  control = input.required<SignalControl<any>>();

  onChange(value: any) {
    this.control().setValue(value);
    this.control().markAsTouched();
  }

  onBlur() {
    this.control().markAsTouched();
  }
}