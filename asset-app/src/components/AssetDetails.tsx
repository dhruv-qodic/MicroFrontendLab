
import { Link, useParams } from 'react-router-dom';
import { assets } from '../data/assets';

export default function AssetDetails() {
    const { assetId } = useParams();

    const asset = assets.find(
        (item) => item.id === Number(assetId)
    );

    if (!asset) {
        return (
            <section>
                <h2>Asset Not Found</h2>
                <Link to="/assets">Back to Assets</Link>
            </section>
        );
    }

    return (
        <section>
            <h2>Asset Details</h2>

            <h3>{asset.name}</h3>

            <p>Asset ID: {asset.id}</p>
            <p>Category: {asset.category}</p>
            <p>Status: {asset.status}</p>
            <p>Purchase Value: ${asset.price}</p>

            <Link to="/assets">
                Back to Asset List
            </Link>
        </section>
    );
}
