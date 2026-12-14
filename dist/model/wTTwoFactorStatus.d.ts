export declare class WTTwoFactorStatus extends null<String, any> {
    'enabled': any | null;
    'required': any | null;
    'recoveryCodesRemaining': any | null;
    static discriminator: string | undefined;
    static attributeTypeMap: Array<{
        name: string;
        baseName: string;
        type: string;
    }>;
    static getAttributeTypeMap(): any;
}
