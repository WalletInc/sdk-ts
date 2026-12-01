import { WTPointsLedgerEntryType } from './wTPointsLedgerEntryType';
export declare class WTPointsLedgerEntry extends null<String, any> {
    'id': any | null;
    'entryType': WTPointsLedgerEntryType;
    'points': any | null;
    'source': any | null;
    'sourceLabel': any | null;
    'createdAt': any | null;
    'employeeName': any | null;
    'reason': any | null;
    'eligibleAmountCents': any | null;
    'balanceAfter'?: any | null;
    static discriminator: string | undefined;
    static attributeTypeMap: Array<{
        name: string;
        baseName: string;
        type: string;
    }>;
    static getAttributeTypeMap(): any;
}
