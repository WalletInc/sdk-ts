import { WTTierThresholdVersionKind } from './wTTierThresholdVersionKind';
export declare class WTTierThresholdVersion extends null<String, any> {
    'versionID': any | null;
    'previousQualifyPoints': any | null;
    'qualifyPoints': any | null;
    'kind': WTTierThresholdVersionKind;
    'upgradedAtSave': any | null;
    'employeeName': any | null;
    'createdAt': any | null;
    'undoneAt': any | null;
    'canUndo': any | null;
    static discriminator: string | undefined;
    static attributeTypeMap: Array<{
        name: string;
        baseName: string;
        type: string;
    }>;
    static getAttributeTypeMap(): any;
}
