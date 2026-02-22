import Button from './button.jsx';

// Storybook meta config
export default {
    title: 'Components/Button',
    component: Button,
    argTypes: {
        variant: { control: 'select', options: ['primary', 'secondary', 'ghost', 'danger', 'success', 'link'] },
        size: { control: 'select', options: ['sm', 'md', 'lg'] },
        loading: { control: 'boolean' },
        disabled: { control: 'boolean' },
        fullWidth: { control: 'boolean' },
    },
};

// ── Stories ──────────────────────────────────────────────────

export const Primary = {
    args: { variant: 'primary', children: 'Buy Now' },
};

export const Secondary = {
    args: { variant: 'secondary', children: 'Learn More' },
};

export const Ghost = {
    args: { variant: 'ghost', children: 'Cancel' },
};

export const Danger = {
    args: { variant: 'danger', children: 'Delete Permanently' },
};

export const Success = {
    args: { variant: 'success', children: 'Confirm Order' },
};

export const Link = {
    args: { variant: 'link', children: 'View details →' },
};

export const Small = {
    args: { variant: 'primary', size: 'sm', children: 'Small Button' },
};

export const Large = {
    args: { variant: 'primary', size: 'lg', children: 'Large CTA' },
};

export const Loading = {
    args: { variant: 'primary', loading: true, children: 'Processing...' },
};

export const Disabled = {
    args: { variant: 'primary', disabled: true, children: 'Unavailable' },
};

export const FullWidth = {
    args: { variant: 'primary', fullWidth: true, children: 'Place Order' },
};

export const AllVariants = {
    render: () => (
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="danger">Danger</Button>
            <Button variant="success">Success</Button>
            <Button variant="link">Link</Button>
        </div>
    ),
};
