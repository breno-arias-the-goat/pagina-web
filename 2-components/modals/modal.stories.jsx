import { useState } from 'react';
import Modal from './modal.jsx';

export default {
    title: 'Components/Modal',
    component: Modal,
    argTypes: {
        size: { control: 'select', options: ['sm', 'md', 'lg', 'xl', 'full'] },
        open: { control: 'boolean' },
    },
};

const ModalTemplate = (args) => {
    const [open, setOpen] = useState(false);
    return (
        <>
            <button onClick={() => setOpen(true)} style={{ cursor: 'pointer' }}>Open Modal</button>
            <Modal {...args} open={open} onClose={() => setOpen(false)} />
        </>
    );
};

export const Default = {
    render: (args) => <ModalTemplate {...args} />,
    args: {
        title: 'Confirm your order',
        size: 'md',
        children: 'Are you sure you want to place this order? This action cannot be undone.',
        footer: <button onClick={() => { }}>Confirm</button>,
    },
};

export const Large = {
    render: (args) => <ModalTemplate {...args} />,
    args: { title: 'Product Details', size: 'lg', children: 'Detailed product description would appear here.' },
};
