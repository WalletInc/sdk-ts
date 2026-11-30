import { WTPrizeGameType } from './wTPrizeGameType';
export declare class WTPrizeGameActiveRequest extends null<String, any> {
    'gameType': WTPrizeGameType;
    'phoneVerificationToken'?: any | null;
    static discriminator: string | undefined;
    static attributeTypeMap: Array<{
        name: string;
        baseName: string;
        type: string;
    }>;
    static getAttributeTypeMap(): any;
}
