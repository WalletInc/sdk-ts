export declare class WTPrizeGamePlayRequest extends null<String, any> {
    'promotionID': any | null;
    'phoneVerificationToken': any | null;
    'excludedStatesResidencyConfirmed'?: any | null;
    static discriminator: string | undefined;
    static attributeTypeMap: Array<{
        name: string;
        baseName: string;
        type: string;
    }>;
    static getAttributeTypeMap(): any;
}
