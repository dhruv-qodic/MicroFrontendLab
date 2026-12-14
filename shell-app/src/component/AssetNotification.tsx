import { useEffect, useState } from 'react';

function AssetNotification() {
    const [asset, setAsset] = useState<{
        id: number;
        name: string;
    } | null>(null);

    useEffect(() => {
        const handleAssetSelected = (event: Event) => {
            const customEvent = event as CustomEvent<{
                id: number;
                name: string;
            }>;

            setAsset(customEvent.detail);
        };

        window.addEventListener(
            'asset-selected',
            handleAssetSelected
        );

        return () => {
            window.removeEventListener(
                'asset-selected',
                handleAssetSelected
            );
        };
    }, []);

    return (
        <div>
            {asset ? (
                <p>Selected Asset: {asset.name}</p>
            ) : (
                <p>No asset selected</p>
            )}
        </div>
    );
}

export default AssetNotification;