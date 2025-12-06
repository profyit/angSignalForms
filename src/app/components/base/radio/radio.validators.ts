import { ValidatorFn } from '../../../core/forms/signal-control';

export class RadioValidators {
    static required: ValidatorFn<any> = (value: any) => {
        if (value === null || value === undefined || value === '') {
            return { required: true };
        }
        return null;
    };
}
