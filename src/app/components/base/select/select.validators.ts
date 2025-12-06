import { ValidatorFn } from '../../../core/forms/signal-control';

export class SelectValidators {
    static required: ValidatorFn<any> = (value: any) => {
        if (value === null || value === undefined || value === '') {
            return { required: true };
        }
        return null;
    };
}
