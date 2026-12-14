import { NavLink } from 'react-router-dom';

const navigation = [
    { label: 'Dashboard', path: '/dashboard' },
    { label: 'Assets', path: '/assets' },
    { label: 'Employees', path: '/employees' },
    { label: 'Reports', path: '/reports' },
];

export default function Sidebar() {
    return (
        <aside
            style={{
                width: '220px',
                padding: '20px',
                borderRight: '1px solid #ddd',
                minHeight: 'calc(100vh - 61px)',
            }}
        >
            <h3>Navigation</h3>

            <nav
                style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '15px',
                }}
            >
                {navigation.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        end={item.path === '/dashboard'}
                        style={({ isActive }) => ({
                            textDecoration: 'none',
                            color: isActive ? 'gray' : 'white',
                            fontWeight: isActive ? 'bold' : 'normal',
                        })}
                    >
                        {item.label}
                    </NavLink>
                ))}
            </nav>
        </aside>
    );
}