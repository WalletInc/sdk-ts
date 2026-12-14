export declare class WTAuthenticationForgotPassword extends null<String, any> {
    'email': string;
    'recaptchaToken'?: string;
    'turnstileToken'?: string;
    static discriminator: string | undefined;
    static attributeTypeMap: Array<{
        name: string;
        baseName: string;
        type: string;
    }>;
    static getAttributeTypeMap(): any;
}
