import { useRoutes } from 'react-router-dom';
import type { Employee } from '@microfrontend/shared-store';
import EmployeeList from './components/EmployeeList';
import EmployeeDetails from './components/EmployeeDetails';
import EmployeeStatistics from './components/EmployeeStatistics';

type EmployeeRoutesProps = {
    onEmployeeSelect?: (employee: Employee) => void;
};

export default function EmployeeRoutes({
    onEmployeeSelect,
}: EmployeeRoutesProps) {
    const routes = useRoutes([
        {
            index: true,
            element: (
                <>
                    <EmployeeStatistics />
                    <EmployeeList onEmployeeSelect={onEmployeeSelect} />
                </>
            ),
        },
        {
            path: 'details/:employeeId',
            element: <EmployeeDetails />,
        },
    ]);

    return routes;
}