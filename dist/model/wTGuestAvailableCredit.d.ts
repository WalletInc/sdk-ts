export declare class WTGuestAvailableCredit extends null<String, any> {
    'creditID': any | null;
    'balanceCents': any | null;
    'isHeld': any | null;
    static discriminator: string | undefined;
    static attributeTypeMap: Array<{
        name: string;
        baseName: string;
        type: string;
    }>;
    static getAttributeTypeMap(): any;
}
