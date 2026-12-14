import { useAppStore } from '@microfrontend/shared-store';

export default function Header() {
    const selectedEmployee = useAppStore((state) => state.selectedEmployee);
    const clearSelectedEmployee = useAppStore((state) => state.clearSelectedEmployee);

    return (
        <header
            style={{
                height: '60px',
                padding: '0 24px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderBottom: '1px solid #ddd',
            }}
        >
            <h2>MicroFrontendLab</h2>

            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                {selectedEmployee && (
                    <span>
                        Selected: {selectedEmployee.name} ({selectedEmployee.department}){' '}
                        <button onClick={clearSelectedEmployee}>Clear</button>
                    </span>
                )}
                <span>Welcome, Admin</span>
            </div>
        </header>
    );
}