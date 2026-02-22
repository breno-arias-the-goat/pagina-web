import Card, { CardHeader, CardBody, CardFooter, CardTitle, CardSubtitle } from './card.jsx';

export default {
    title: 'Components/Card',
    component: Card,
    argTypes: {
        variant: { control: 'select', options: ['default', 'elevated', 'outlined', 'filled', 'interactive'] },
        horizontal: { control: 'boolean' },
    },
};

export const Default = {
    args: {
        variant: 'default',
        children: (
            <>
                <CardHeader><CardTitle>Card Title</CardTitle><CardSubtitle>Subtitle</CardSubtitle></CardHeader>
                <CardBody>Card body content goes here. This is a description of the item.</CardBody>
                <CardFooter>Action</CardFooter>
            </>
        ),
    },
};

export const Elevated = {
    args: { variant: 'elevated', children: <CardBody>Elevated card with deeper shadow.</CardBody> },
};

export const Outlined = {
    args: { variant: 'outlined', children: <CardBody>Outlined card using border only.</CardBody> },
};

export const Interactive = {
    args: {
        variant: 'interactive',
        onClick: () => alert('Card clicked!'),
        children: (
            <>
                <CardHeader><CardTitle>Interactive Card</CardTitle></CardHeader>
                <CardBody>Click me to trigger an action.</CardBody>
            </>
        ),
    },
};

export const ProductCard = {
    render: () => (
        <Card variant="interactive" style={{ maxWidth: 320 }}>
            <CardHeader>
                <CardTitle>Uni-Ball AIR</CardTitle>
                <CardSubtitle>Rollerball Pen</CardSubtitle>
            </CardHeader>
            <CardBody>
                <p>Smooth liquid ink delivery. Available in multiple colors.</p>
                <p className="card__price">$12.99</p>
            </CardBody>
            <CardFooter>Add to cart</CardFooter>
        </Card>
    ),
};
