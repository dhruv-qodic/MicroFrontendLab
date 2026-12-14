
    export type RemoteKeys = 'assetApp/AssetList';
    type PackageType<T> = T extends 'assetApp/AssetList' ? typeof import('assetApp/AssetList') :any;