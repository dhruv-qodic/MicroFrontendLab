
import { useEffect } from 'react';
import { assets } from '../data/assets';
import { Link, useSearchParams } from 'react-router-dom';
import {
    useAppStore,
    type AssetFilterAppliedDetail,
} from '@microfrontend/shared-store';

const ASSET_FILTER_APPLIED_EVENT = 'asset-filter-applied';

type AssetListProps = {
    employeeId?: number | null;
    employeeName?: string | null;
    status?: string | null;
    category?: string | null;
};

export default function AssetList({
    employeeId = null,
    employeeName = null,
    status = null,
    category = null,
}: AssetListProps) {
    const [, setSearchParams] = useSearchParams();
    const clearSelectedEmployee = useAppStore(
        (state) => state.clearSelectedEmployee
    );

    const filteredAssets = assets.filter((asset) => {
        const matchesEmployee =
            employeeId === null || asset.employeeId === employeeId;
        const matchesStatus = !status || asset.status === status;
        const matchesCategory = !category || asset.category === category;

        return matchesEmployee && matchesStatus && matchesCategory;
    });

    useEffect(() => {
        const detail: AssetFilterAppliedDetail = {
            employeeId,
            employeeName,
            filteredCount: filteredAssets.length,
            assetNames: filteredAssets.map((asset) => asset.name),
        };

        try {
            sessionStorage.setItem('last-asset-filter', JSON.stringify(detail));
        } catch {
            // ignore storage errors
        }

        window.dispatchEvent(
            new CustomEvent<AssetFilterAppliedDetail>(ASSET_FILTER_APPLIED_EVENT, {
                detail,
            })
        );
    }, [employeeId, employeeName, filteredAssets.length]);

    const handleClearFilter = () => {
        clearSelectedEmployee();
        setSearchParams({});
    };

    return (
        <section>
            <h2>Asset List</h2>
            {employeeId !== null && (
                <div style={{ marginBottom: '12px' }}>
                    <span>
                        Showing {filteredAssets.length} asset(s) for{' '}
                        {employeeName ?? `Employee #${employeeId}`}{' '}
                    </span>
                    <button onClick={handleClearFilter}>Clear Filter</button>
                </div>
            )}

            <div>
                {filteredAssets.map((asset) => (
                    <div key={asset.id}>
                        <h3>{asset.name}</h3>
                        <p>
                            Category: {asset.category} | Status: {asset.status} | Price: ${asset.price}
                        </p>

                        <Link to={`/assets/details/${asset.id}`}>
                            View Details
                        </Link>
                    </div>
                ))}
            </div>
        </section>
    );
}
