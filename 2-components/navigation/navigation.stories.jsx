import Navbar, { NavItem, Tabs, Breadcrumb } from './navbar.jsx';

export default { title: 'Components/Navigation', component: Navbar };

export const NavbarStory = {
    name: 'Navbar',
    render: () => (
        <Navbar
            brand={<strong style={{ fontSize: '1.125rem', fontWeight: 700 }}>uni·ball</strong>}
            nav={
                <>
                    <NavItem href="#" active>Products</NavItem>
                    <NavItem href="#">Collections</NavItem>
                    <NavItem href="#">About</NavItem>
                </>
            }
            actions={<button style={{ cursor: 'pointer' }}>Cart (0)</button>}
        />
    ),
};

export const TabsUnderline = {
    name: 'Tabs — Underline',
    render: () => {
        const [active, setActive] = React.useState('overview');
        return (
            <Tabs
                variant="underline"
                activeTab={active}
                onChange={setActive}
                tabs={[
                    { id: 'overview', label: 'Overview' },
                    { id: 'specs', label: 'Specifications' },
                    { id: 'reviews', label: 'Reviews' },
                ]}
            />
        );
    },
};

export const BreadcrumbStory = {
    name: 'Breadcrumb',
    render: () => (
        <Breadcrumb
            items={[
                { label: 'Home', href: '/' },
                { label: 'Rollerball Pens', href: '/pens' },
                { label: 'uni-ball AIR' },
            ]}
        />
    ),
};
