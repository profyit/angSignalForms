import { Component, input, viewChild } from '@angular/core';
import { MatSelect, MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { ErrorStateMatcher } from '@angular/material/core';
import { SignalControl } from '../../../core/forms/signal-control';

@Component({
  selector: 'app-select',
  standalone: true,
  imports: [MatSelectModule, MatFormFieldModule],
  templateUrl: './select.component.html',
  styleUrl: './select.component.scss'
})
export class SelectComponent {
  label = input.required<string>();
  options = input.required<{ label: string, value: any }[]>();
  control = input.required<SignalControl<any>>();

  matSelect = viewChild.required(MatSelect);

  matcher: ErrorStateMatcher = {
    isErrorState: () => {
      return this.control().touched() && !!this.control().errors();
    }
  };

  onSelectionChange(value: any) {
    this.control().setValue(value);
  }

  onOpenedChange(isOpen: boolean) {
    if (!isOpen) {
      this.control().markAsTouched();
      this.matSelect().updateErrorState();
    }
  }
}