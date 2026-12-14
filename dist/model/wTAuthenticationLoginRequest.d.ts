export declare class WTAuthenticationLoginRequest extends null<String, any> {
    'username': any | null;
    'password': any | null;
    'turnstileToken'?: any | null;
    static discriminator: string | undefined;
    static attributeTypeMap: Array<{
        name: string;
        baseName: string;
        type: string;
    }>;
    static getAttributeTypeMap(): any;
}
