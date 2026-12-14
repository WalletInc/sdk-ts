export declare class WTAuthenticationResetPassword extends null<String, any> {
    'username': any | null;
    'password': any | null;
    'turnstileToken'?: string;
    'token': any | null;
    static discriminator: string | undefined;
    static attributeTypeMap: Array<{
        name: string;
        baseName: string;
        type: string;
    }>;
    static getAttributeTypeMap(): any;
}
