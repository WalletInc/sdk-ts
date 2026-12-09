import { WTPrizeGameState } from './wTPrizeGameState';
export declare class WTPrizeGameStateEntry extends null<String, any> {
    'promotionID': any | null;
    'state': WTPrizeGameState;
    static discriminator: string | undefined;
    static attributeTypeMap: Array<{
        name: string;
        baseName: string;
        type: string;
    }>;
    static getAttributeTypeMap(): any;
}
