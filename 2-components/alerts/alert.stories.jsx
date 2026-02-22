import Alert from './alert.jsx';

export default {
    title: 'Components/Alert',
    component: Alert,
    argTypes: {
        variant: { control: 'select', options: ['info', 'success', 'warning', 'danger', 'neutral'] },
        dismissible: { control: 'boolean' },
    },
};

export const Info = {
    args: { variant: 'info', title: 'Info', children: 'Your order has been received and is being processed.' },
};
export const Success = {
    args: { variant: 'success', title: 'Order placed!', children: 'Your pen set will arrive in 2–3 business days.' },
};
export const Warning = {
    args: { variant: 'warning', title: 'Low stock', children: 'Only 3 items left in this colour.' },
};
export const Danger = {
    args: { variant: 'danger', title: 'Payment failed', children: 'Please update your payment method and try again.' },
};
export const Dismissible = {
    args: { variant: 'info', dismissible: true, children: 'Tap the × to dismiss this notification.' },
};
