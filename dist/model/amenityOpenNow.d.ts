export declare class AmenityOpenNow {
    'isOpen': any | null;
    'changesAt': any | null;
    'changesAtLocal': any | null;
    static discriminator: string | undefined;
    static attributeTypeMap: Array<{
        name: string;
        baseName: string;
        type: string;
    }>;
    static getAttributeTypeMap(): {
        name: string;
        baseName: string;
        type: string;
    }[];
}
