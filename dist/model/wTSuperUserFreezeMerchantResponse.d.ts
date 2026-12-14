export declare class WTSuperUserFreezeMerchantResponse extends null<String, any> {
    'frozen': boolean;
    'alreadyFrozen': any | null;
    'purged': any | null;
    'socketsClosed': any | null;
    'sessionsEnded': any | null;
    static discriminator: string | undefined;
    static attributeTypeMap: Array<{
        name: string;
        baseName: string;
        type: string;
    }>;
    static getAttributeTypeMap(): any;
}
