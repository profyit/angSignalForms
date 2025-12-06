import { Component, input } from '@angular/core';
import { SignalGroup } from '../../../core/forms/signal-group';
import { InputComponent } from '../../base/input/input.component';
import { SelectComponent } from '../../base/select/select.component';

@Component({
  selector: 'app-composite-one',
  standalone: true,
  imports: [InputComponent, SelectComponent],
  templateUrl: './composite-one.component.html',
  styleUrl: './composite-one.component.scss'
})
export class CompositeOneComponent {
  group = input.required<SignalGroup<{ fullName: string, email: string, country: string }>>();

  countryOptions = [
    { label: 'USA', value: 'usa' },
    { label: 'Canada', value: 'canada' },
    { label: 'UK', value: 'uk' }
  ];
}