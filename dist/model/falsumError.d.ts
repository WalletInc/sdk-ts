export declare class FalsumError extends null<String, any> {
    'message': any | null;
    'fields': any | null;
    'mfaChallenge'?: any | null;
    static discriminator: string | undefined;
    static attributeTypeMap: Array<{
        name: string;
        baseName: string;
        type: string;
    }>;
    static getAttributeTypeMap(): any;
}
