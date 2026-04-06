import { api } from 'lwc';
import LightningModal from 'lightning/modal';

export default class DynamicModal extends LightningModal {
    @api title;
    @api primaryLabel;
    @api secondaryLabel;
    @api fields;

    handlePrimary() {
        this.close({ action: 'primary', values: this.getValues() });
    }

    handleSecondary() {
        this.close({ action: 'secondary'});
    }

    getValues() {
        const inputs = this.template.querySelectorAll('[data-name]');
        const values = {};
        
        inputs.forEach(input => {
            console.log(JSON.stringify(input))
            values[input.dataset.name] =
                input.type === 'checkbox'
                    ? input.checked
                    : input.value;
        });

        return values;
    }
}
