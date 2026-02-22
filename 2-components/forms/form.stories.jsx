import Input, { Textarea, Select, Checkbox, Radio } from './input.jsx';

export default {
    title: 'Components/Forms',
    component: Input,
};

export const DefaultInput = {
    args: { label: 'Full Name', placeholder: 'Your name', helperText: 'As shown on your ID.' },
};
export const WithError = {
    args: { label: 'Email', type: 'email', defaultValue: 'notanemail', error: 'Please enter a valid email address.' },
};
export const WithPrefix = {
    args: { label: 'Price', type: 'number', prefix: '$', placeholder: '0.00' },
};
export const TextareaStory = {
    name: 'Textarea',
    render: () => <Textarea label="Message" placeholder="Write your message..." helperText="Max 500 characters." rows={4} />,
};
export const SelectStory = {
    name: 'Select',
    render: () => (
        <Select
            label="Pen Type"
            options={[
                { value: '', label: 'Choose a type…' },
                { value: 'rollerball', label: 'Rollerball' },
                { value: 'gel', label: 'Gel' },
                { value: 'ballpoint', label: 'Ballpoint' },
            ]}
        />
    ),
};
export const CheckboxStory = {
    name: 'Checkbox',
    render: () => <Checkbox label="I agree to the Terms of Service" helperText="Required to complete checkout." />,
};
export const RadioGroupStory = {
    name: 'Radio Group',
    render: () => (
        <fieldset style={{ border: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
            <legend style={{ fontWeight: 600, marginBottom: 8 }}>Ink Color</legend>
            <Radio name="color" value="black" label="Black" defaultChecked />
            <Radio name="color" value="blue" label="Blue" />
            <Radio name="color" value="red" label="Red" />
        </fieldset>
    ),
};
