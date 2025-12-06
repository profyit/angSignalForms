import { computed, Signal } from '@angular/core';
import { SignalControl, ControlStatus } from './signal-control';

export class SignalGroup<T extends Record<string, any>> {
  readonly controls: { [K in keyof T]: SignalControl<T[K]> };

  readonly value: Signal<T>;
  readonly status: Signal<ControlStatus>;
  readonly isValid: Signal<boolean>;

  constructor(controls: { [K in keyof T]: SignalControl<T[K]> }) {
    this.controls = controls;

    this.value = computed(() => {
      const val = {} as T;
      for (const key in this.controls) {
        val[key] = this.controls[key].value();
      }
      return val;
    });

    this.status = computed(() => {
      for (const key in this.controls) {
        if (this.controls[key].status() === 'INVALID') {
          return 'INVALID';
        }
      }
      return 'VALID';
    });

    this.isValid = computed(() => this.status() === 'VALID');
  }

  get<K extends keyof T>(key: K): SignalControl<T[K]> {
    return this.controls[key];
  }

  markAllAsTouched() {
    for (const key in this.controls) {
      this.controls[key].markAsTouched();
    }
  }
}