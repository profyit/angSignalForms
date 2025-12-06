import { Component, input } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { SignalControl } from '../../../core/forms/signal-control';

@Component({
  selector: 'app-file',
  standalone: true,
  imports: [MatButtonModule, MatIconModule],
  templateUrl: './file.component.html',
  styleUrl: './file.component.scss'
})
export class FileComponent {
  label = input.required<string>();
  control = input.required<SignalControl<File | null>>();

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.control().setValue(input.files[0]);
    } else {
      this.control().setValue(null);
    }
    this.control().markAsTouched();
  }
}