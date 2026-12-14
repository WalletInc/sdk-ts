export declare class WTSuperUserActiveEmployee extends null<String, any> {
    'employeeID': string;
    'firstName'?: string;
    'lastName'?: string;
    'email'?: string;
    'merchantID': string;
    'companyName'?: string;
    'planNickname'?: string;
    'isFrozen': boolean;
    'connectedAt': any | null;
    'ip'?: string;
    'host'?: any | null;
    'isWalletStaff': any | null;
    static discriminator: string | undefined;
    static attributeTypeMap: Array<{
        name: string;
        baseName: string;
        type: string;
    }>;
    static getAttributeTypeMap(): any;
}
