import { ValidatorFn } from '../../../core/forms/signal-control';

export class InputValidators {
    static required: ValidatorFn<any> = (value: any) => {
        if (value === null || value === undefined || value === '') {
            return { required: true };
        }
        return null;
    };

    static minLength(min: number): ValidatorFn<string> {
        return (value: string) => {
            if (!value || value.length < min) {
                return { minLength: { requiredLength: min, actualLength: value ? value.length : 0 } };
            }
            return null;
        };
    }

    static email: ValidatorFn<string> = (value: string) => {
        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
        if (value && !emailRegex.test(value)) {
            return { email: true };
        }
        return null;
    };

    static pattern(regex: RegExp): ValidatorFn<string> {
        return (value: string) => {
            if (value && !regex.test(value)) {
                return { pattern: true };
            }
            return null;
        };
    }
}
