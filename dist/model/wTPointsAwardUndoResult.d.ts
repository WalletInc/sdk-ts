import { WTPointsAwardUndoResultTierReverted } from './wTPointsAwardUndoResultTierReverted';
export declare class WTPointsAwardUndoResult extends null<String, any> {
    'pointsReversed': any | null;
    'balance': any | null;
    'tierReverted': WTPointsAwardUndoResultTierReverted;
    'replayed': any | null;
    static discriminator: string | undefined;
    static attributeTypeMap: Array<{
        name: string;
        baseName: string;
        type: string;
    }>;
    static getAttributeTypeMap(): any;
}
