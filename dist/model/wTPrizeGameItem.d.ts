export declare class WTPrizeGameItem extends null<String, any> {
    'id': any | null;
    'label': any | null;
    'retailValueCents': any | null;
    'oddsBasisPoints': any | null;
    'currentOddsBasisPoints': any | null;
    'quantity': any | null;
    'remaining': any | null;
    'claimTerms': any | null;
    'claimByDate': any | null;
    static discriminator: string | undefined;
    static attributeTypeMap: Array<{
        name: string;
        baseName: string;
        type: string;
    }>;
    static getAttributeTypeMap(): any;
}
