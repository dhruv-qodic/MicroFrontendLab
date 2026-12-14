import { useRoutes, useSearchParams } from 'react-router-dom';
import AssetList from './components/AssetList';
import AssetDetails from './components/AssetDetails';
import { useAppStore } from '@microfrontend/shared-store';

type AssetRoutesProps = {
    userRole?: string;
};

export default function AssetRoutes({ userRole }: AssetRoutesProps) {
    const selectedEmployee = useAppStore(
        (state) => state.selectedEmployee
    );
    const [searchParams] = useSearchParams();

    const urlEmployeeId = searchParams.get('employeeId');
    const parsedUrlEmployeeId = urlEmployeeId ? Number(urlEmployeeId) : null;
    const activeEmployeeId =
        parsedUrlEmployeeId && !Number.isNaN(parsedUrlEmployeeId)
            ? parsedUrlEmployeeId
            : selectedEmployee?.id ?? null;

    const status = searchParams.get('status');
    const category = searchParams.get('category');

    const routes = useRoutes([
        {
            index: true,
            element: (
                <AssetList
                    employeeId={activeEmployeeId}
                    employeeName={selectedEmployee?.name ?? null}
                    status={status}
                    category={category}
                />
            ),
        },
        {
            path: 'details/:assetId',
            element: <AssetDetails />,
        },
    ]);

    return (
        <>
            <div>
                {userRole && <p>Access Role: {userRole}</p>}
                {selectedEmployee ? (
                    <div>
                        <h2>Selected Employee</h2>

                        <p>Name: {selectedEmployee.name}</p>
                        <p>Department: {selectedEmployee.department}</p>
                        <p>ID: {selectedEmployee.id}</p>
                    </div>
                ) : activeEmployeeId !== null ? (
                    <p>Filtering assets for Employee ID: {activeEmployeeId}</p>
                ) : (
                    <p>No employee selected.</p>
                )}
            </div>

            {routes}
        </>
    );
}