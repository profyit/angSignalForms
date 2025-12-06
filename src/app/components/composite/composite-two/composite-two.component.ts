import { Component, input } from '@angular/core';
import { SignalGroup } from '../../../core/forms/signal-group';
import { RadioComponent } from '../../base/radio/radio.component';
import { FileComponent } from '../../base/file/file.component';
import { InputComponent } from '../../base/input/input.component';

@Component({
  selector: 'app-composite-two',
  standalone: true,
  imports: [RadioComponent, FileComponent, InputComponent],
  templateUrl: './composite-two.component.html',
  styleUrl: './composite-two.component.scss'
})
export class CompositeTwoComponent {
  group = input.required<SignalGroup<{ contactMethod: string, phone: string, password: string, resume: File | null }>>();

  contactOptions = [
    { label: 'Email', value: 'email' },
    { label: 'Phone', value: 'phone' },
    { label: 'Carrier Pigeon', value: 'pigeon' }
  ];
}