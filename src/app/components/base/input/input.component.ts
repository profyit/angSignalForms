import { Component, input, viewChild } from '@angular/core';
import { MatInput, MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { ErrorStateMatcher } from '@angular/material/core';
import { SignalControl } from '../../../core/forms/signal-control';

@Component({
  selector: 'app-input',
  standalone: true,
  imports: [MatInputModule, MatFormFieldModule],
  templateUrl: './input.component.html',
  styleUrl: './input.component.scss'
})
export class InputComponent {
  label = input.required<string>();
  control = input.required<SignalControl<string>>();
  type = input<string>('text');

  matInput = viewChild.required(MatInput);

  matcher: ErrorStateMatcher = {
    isErrorState: () => {
      // console.log('isErrorState', this.control().touched(), !!this.control().errors());
      return this.control().touched() && !!this.control().errors();
    }
  };

  onInput(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.control().setValue(value);
  }

  onBlur() {
    this.control().markAsTouched();
    // Force MatInput to re-check error state after signal update
    this.matInput().updateErrorState();
  }
}