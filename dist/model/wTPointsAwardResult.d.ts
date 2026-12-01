import { WTPointsSkipReason } from './wTPointsSkipReason';
export declare class WTPointsAwardResult extends null<String, any> {
    'skipped'?: WTPointsSkipReason;
    'entryID'?: any | null;
    'pointsAwarded'?: any | null;
    'balance'?: any | null;
    'lifetimeEarned'?: any | null;
    'earned12Months'?: any | null;
    'previousTierID'?: any | null;
    'newTierID'?: any | null;
    'tierChanged'?: any | null;
    'newTierName'?: any | null;
    'replayed'?: any | null;
    static discriminator: string | undefined;
    static attributeTypeMap: Array<{
        name: string;
        baseName: string;
        type: string;
    }>;
    static getAttributeTypeMap(): any;
}
export declare namespace WTPointsAwardResult {
}
