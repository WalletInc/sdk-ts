export declare class WTAuthenticationResendVerification extends null<String, any> {
    'email': any | null;
    'turnstileToken'?: string;
    static discriminator: string | undefined;
    static attributeTypeMap: Array<{
        name: string;
        baseName: string;
        type: string;
    }>;
    static getAttributeTypeMap(): any;
}
