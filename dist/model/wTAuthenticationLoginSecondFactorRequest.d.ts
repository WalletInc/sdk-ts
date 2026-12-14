export declare class WTAuthenticationLoginSecondFactorRequest extends null<String, any> {
    'mfaChallenge': any | null;
    'mfaCode': any | null;
    'ssoPayload'?: any | null;
    'sigPayload'?: any | null;
    static discriminator: string | undefined;
    static attributeTypeMap: Array<{
        name: string;
        baseName: string;
        type: string;
    }>;
    static getAttributeTypeMap(): any;
}
