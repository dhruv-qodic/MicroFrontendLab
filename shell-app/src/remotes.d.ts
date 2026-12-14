
declare module 'assetApp/AssetList' {
    import { ComponentType } from 'react';
    const AssetList: ComponentType<{ user?: { id: number; name: string; role: string } }>;
    export default AssetList;
}

declare module 'assetApp/AssetDetails' {
    import { ComponentType } from 'react';
    const AssetDetails: ComponentType<{ user?: { id: number; name: string; role: string } }>;
    export default AssetDetails;
}

declare module 'assetApp/AssetStatistics' {
    import { ComponentType } from 'react';
    const AssetStatistics: ComponentType;
    export default AssetStatistics;
}


declare module 'employeeApp/EmployeeRoutes' {
    import { ComponentType } from 'react';
    import type { Employee } from '@microfrontend/shared-store';

    interface EmployeeRoutesProps {
        onEmployeeSelect?: (employee: Employee) => void;
    }

    const EmployeeRoutes: ComponentType<EmployeeRoutesProps>;

    export default EmployeeRoutes;
}

declare module 'assetApp/AssetRoutes' {
    import { ComponentType } from 'react';

    interface AssetRoutesProps {
        userRole?: string;
    }

    const AssetRoutes: ComponentType<AssetRoutesProps>;

    export default AssetRoutes;
}

declare module 'reportsApp/ReportsRoutes' {
    import { ComponentType } from 'react';

    const ReportsRoutes: ComponentType;
    export default ReportsRoutes;
}
