export declare class WTAuthenticationResetPassword extends null<String, any> {
    'username'?: any | null;
    'password': any | null;
    'token': any | null;
    'turnstileToken'?: string;
    static discriminator: string | undefined;
    static attributeTypeMap: Array<{
        name: string;
        baseName: string;
        type: string;
    }>;
    static getAttributeTypeMap(): any;
}
