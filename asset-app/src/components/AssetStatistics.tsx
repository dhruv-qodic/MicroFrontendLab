
import { assets } from '../data/assets';

export default function AssetStatistics() {
    const totalAssets = assets.length;

    const availableAssets = assets.filter(
        (asset) => asset.status === 'Available'
    ).length;

    const allocatedAssets = assets.filter(
        (asset) => asset.status === 'Allocated'
    ).length;

    const maintenanceAssets = assets.filter(
        (asset) => asset.status === 'Maintenance'
    ).length;

    const totalValue = assets.reduce(
        (total, asset) => total + asset.price,
        0
    );

    return (
        <section>
            <h2>Asset Statistics</h2>

            <p>Total Assets: {totalAssets}</p>
            <p>Available Assets: {availableAssets}</p>
            <p>Allocated Assets: {allocatedAssets}</p>
            <p>Maintenance Assets: {maintenanceAssets}</p>
            <p>Total Asset Value: ${totalValue}</p>
        </section>
    );
}
