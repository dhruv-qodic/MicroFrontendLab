import { useEffect, useState } from 'react';
import { reports } from '../data/reports';
import {
    useAppStore,
    type AssetFilterAppliedDetail,
} from '@microfrontend/shared-store';

const ASSET_FILTER_APPLIED_EVENT = 'asset-filter-applied';

function getInitialAssetFilter(): AssetFilterAppliedDetail | null {
    try {
        const stored = sessionStorage.getItem('last-asset-filter');
        return stored ? (JSON.parse(stored) as AssetFilterAppliedDetail) : null;
    } catch {
        return null;
    }
}

export default function ReportSummary() {
    const selectedEmployee = useAppStore(
        (state) => state.selectedEmployee
    );
    const [assetFilter, setAssetFilter] =
        useState<AssetFilterAppliedDetail | null>(getInitialAssetFilter);

    useEffect(() => {
        const handleAssetFilterApplied = (event: Event) => {
            const customEvent = event as CustomEvent<AssetFilterAppliedDetail>;
            setAssetFilter(customEvent.detail);
        };

        window.addEventListener(
            ASSET_FILTER_APPLIED_EVENT,
            handleAssetFilterApplied
        );

        return () => {
            window.removeEventListener(
                ASSET_FILTER_APPLIED_EVENT,
                handleAssetFilterApplied
            );
        };
    }, []);
    const totalReports = reports.length;

    const completedReports = reports.filter(
        (report) => report.status === 'Completed'
    ).length;

    const pendingReports = reports.filter(
        (report) => report.status === 'Pending'
    ).length;

    return (
        <section>
            <h2>Report Summary</h2>
            {selectedEmployee ? (
                <p>
                    Showing reports for: {selectedEmployee.name} ({selectedEmployee.department})
                </p>
            ) : (
                <p>No employee selected.</p>
            )}

            {assetFilter && (
                <div style={{ marginBottom: '16px', padding: '12px', border: '1px solid #ddd', borderRadius: '8px' }}>
                    <h3>Latest Asset Filter Applied</h3>
                    <p>
                        Employee:{' '}
                        {assetFilter.employeeName ??
                            (assetFilter.employeeId !== null
                                ? `Employee #${assetFilter.employeeId}`
                                : 'All Employees')}
                    </p>
                    <p>Filtered Assets Count: {assetFilter.filteredCount}</p>
                    {assetFilter.assetNames.length > 0 && (
                        <p>Assets: {assetFilter.assetNames.join(', ')}</p>
                    )}
                </div>
            )}

            <div style={{ display: 'flex', gap: '30px' }}>
                <div>
                    <h3>Total Reports</h3>
                    <p>{totalReports}</p>
                </div>

                <div>
                    <h3>Completed Reports</h3>
                    <p>{completedReports}</p>
                </div>

                <div>
                    <h3>Pending Reports</h3>
                    <p>{pendingReports}</p>
                </div>
            </div>
        </section>
    );
}