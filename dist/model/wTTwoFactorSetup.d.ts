export declare class WTTwoFactorSetup extends null<String, any> {
    'secret': any | null;
    'otpauthURL': any | null;
    'qrCodeDataURL': any | null;
    static discriminator: string | undefined;
    static attributeTypeMap: Array<{
        name: string;
        baseName: string;
        type: string;
    }>;
    static getAttributeTypeMap(): any;
}
