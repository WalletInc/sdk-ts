export declare class WTTierThresholdUndoResult extends null<String, any> {
    'movedAtSave': any | null;
    'movedByPurchasesSince': any | null;
    'movedAgainSinceLeftAlone': any | null;
    'discountUses': any | null;
    'reverted': any | null;
    'thresholdRestoredTo': any | null;
    'newVersionID': any | null;
    static discriminator: string | undefined;
    static attributeTypeMap: Array<{
        name: string;
        baseName: string;
        type: string;
    }>;
    static getAttributeTypeMap(): any;
}
