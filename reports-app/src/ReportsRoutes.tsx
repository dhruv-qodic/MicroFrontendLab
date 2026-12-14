import { Link, useRoutes } from 'react-router-dom';

import ReportSummary from './components/ReportSummary';
import AssetReport from './components/AssetReport';
import EmployeeReport from './components/EmployeeReport';

export default function ReportsRoutes() {
    const routes = useRoutes([
        {
            index: true,
            element: <ReportSummary />,
        },
        {
            path: 'assets',
            element: <AssetReport />,
        },
        {
            path: 'employees',
            element: <EmployeeReport />,
        },
    ]);

    return (
        <>
            <nav style={{ display: 'flex', gap: '20px' }}>
                <Link to="/reports">Summary</Link>
                <Link to="/reports/assets">Asset Reports</Link>
                <Link to="/reports/employees">Employee Reports</Link>
            </nav>

            <hr />

            {routes}
        </>
    );
}