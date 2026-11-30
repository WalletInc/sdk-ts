export declare class WTPrizePromotionItem extends null<String, any> {
    'label': any | null;
    'retailValueCents': any | null;
    'oddsBasisPoints': any | null;
    'quantity': any | null;
    'claimTerms': any | null;
    'claimByDate': any | null;
    'id': any | null;
    'remaining': any | null;
    'advertisementCreditID'?: any | null;
    static discriminator: string | undefined;
    static attributeTypeMap: Array<{
        name: string;
        baseName: string;
        type: string;
    }>;
    static getAttributeTypeMap(): any;
}
