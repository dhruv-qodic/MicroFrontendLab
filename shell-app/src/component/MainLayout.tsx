import { Outlet } from 'react-router-dom';

import Header from './Header';
import Sidebar from './Sidebar';

export default function MainLayout() {
    return (
        <div style={{ minHeight: '100vh' }}>
            <Header />

            <div
                style={{
                    display: 'flex',
                    minHeight: 'calc(100vh - 61px)',
                }}
            >
                <Sidebar />

                <main
                    style={{
                        flex: 1,
                        padding: '24px',
                        minWidth: 0,
                    }}
                >
                    <Outlet />
                </main>
            </div>
        </div>
    );
}