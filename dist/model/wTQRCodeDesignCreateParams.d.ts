export declare class WTQRCodeDesignCreateParams extends null<String, any> {
    'name': any | null;
    'serializedJsonConfiguration': {
        [key: string]: any;
    };
    'serializedJsonBorder'?: {
        [key: string]: any;
    };
    static discriminator: string | undefined;
    static attributeTypeMap: Array<{
        name: string;
        baseName: string;
        type: string;
    }>;
    static getAttributeTypeMap(): any;
}
