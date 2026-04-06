import { LightningElement } from 'lwc';
import DynamicModal from 'c/dynamicModal';

export default class ModalParent extends LightningElement {

    async openModal() {
       const result = await DynamicModal.open({
            size: 'medium',
            title: 'Create new list',
            primaryLabel: 'Create',
            secondaryLabel: 'Cancel',
            fields: [
                { name: 'name', label: 'List Name', type: 'text', value: '' },
                { name: 'default', label: 'Check list as default', type: 'checkbox', value: false }
            ]
        });

        if (result?.action === 'primary') {
            console.log('User accepted');
        } else {
            console.log('User cancelled');
        }
    }
}