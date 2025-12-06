import { signal, computed, WritableSignal, Signal } from '@angular/core';

export type ValidationErrors = { [key: string]: any };
export type ValidatorFn<T> = (value: T) => ValidationErrors | null;
export type ControlStatus = 'VALID' | 'INVALID' | 'PENDING';

export class SignalControl<T> {
  readonly value: WritableSignal<T>;
  readonly touched: WritableSignal<boolean> = signal(false);
  readonly dirty: WritableSignal<boolean> = signal(false);
  
  private readonly validators: ValidatorFn<T>[];

  readonly errors: Signal<ValidationErrors | null>;
  readonly status: Signal<ControlStatus>;
  readonly isValid: Signal<boolean>;

  constructor(initialValue: T, validators: ValidatorFn<T>[] = []) {
    this.value = signal(initialValue);
    this.validators = validators;

    this.errors = computed(() => {
      const val = this.value();
      for (const validator of this.validators) {
        const errors = validator(val);
        if (errors) {
          return errors;
        }
      }
      return null;
    });

    this.status = computed(() => {
      return this.errors() ? 'INVALID' : 'VALID';
    });

    this.isValid = computed(() => this.status() === 'VALID');
  }

  setValue(val: T) {
    this.value.set(val);
    this.dirty.set(true);
  }

  markAsTouched() {
    this.touched.set(true);
  }
  
  markAsDirty() {
    this.dirty.set(true);
  }
}