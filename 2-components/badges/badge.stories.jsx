import Badge from './badge.jsx';

export default {
    title: 'Components/Badge',
    component: Badge,
    argTypes: {
        variant: { control: 'select', options: ['default', 'info', 'success', 'warning', 'danger', 'purple', 'teal'] },
        size: { control: 'select', options: ['sm', 'md', 'lg'] },
        dot: { control: 'boolean' },
        solid: { control: 'boolean' },
        count: { control: 'boolean' },
    },
};

export const Default = { args: { children: 'Default' } };
export const Info = { args: { variant: 'info', children: 'New' } };
export const Success = { args: { variant: 'success', children: 'In Stock' } };
export const Warning = { args: { variant: 'warning', children: 'Low Stock', dot: true } };
export const Danger = { args: { variant: 'danger', children: 'Out of Stock' } };
export const SolidInfo = { args: { variant: 'info', solid: true, children: 'Featured' } };
export const Count = { args: { variant: 'danger', count: true, children: '3' } };
export const AllVariants = {
    render: () => (
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
            <Badge>Default</Badge>
            <Badge variant="info">Info</Badge>
            <Badge variant="success">Success</Badge>
            <Badge variant="warning">Warning</Badge>
            <Badge variant="danger">Danger</Badge>
            <Badge variant="purple">Purple</Badge>
            <Badge variant="teal">Teal</Badge>
        </div>
    ),
};
