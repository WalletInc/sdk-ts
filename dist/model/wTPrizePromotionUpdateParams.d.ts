import { WTPrizeGamePlacement } from './wTPrizeGamePlacement';
export declare class WTPrizePromotionUpdateParams extends null<String, any> {
    'isActive'?: any | null;
    'placement'?: WTPrizeGamePlacement;
    'endDate'?: any | null;
    'title'?: any | null;
    static discriminator: string | undefined;
    static attributeTypeMap: Array<{
        name: string;
        baseName: string;
        type: string;
    }>;
    static getAttributeTypeMap(): any;
}
