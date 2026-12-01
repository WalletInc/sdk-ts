import { WTPrizeGamePlacement } from './wTPrizeGamePlacement';
import { WTPrizeGamePlayLimitPeriod } from './wTPrizeGamePlayLimitPeriod';
import { WTPrizeGameTrigger } from './wTPrizeGameTrigger';
import { WTPrizeGameType } from './wTPrizeGameType';
import { WTPrizePromotionLargePoolStates } from './wTPrizePromotionLargePoolStates';
export declare class WTPrizePromotionCreateParams extends null<String, any> {
    'gameType': WTPrizeGameType;
    'title': any | null;
    'winOdds'?: any | null;
    'prizeTiers'?: any | null;
    'items'?: any | null;
    'noRestrictedItemsAttested'?: any | null;
    'sponsorTermsAccepted'?: any | null;
    'sponsorLegalName'?: any | null;
    'freePlayLocation'?: any | null;
    'paymentDesignID'?: any | null;
    'perGuestPlayLimit': any | null;
    'playLimitPeriod': WTPrizeGamePlayLimitPeriod;
    'startDate': any | null;
    'endDate': any | null;
    'timeZone'?: any | null;
    'triggerType': WTPrizeGameTrigger;
    'minimumAge'?: any | null;
    'registrationAttested'?: any | null;
    'largePoolStates'?: WTPrizePromotionLargePoolStates;
    'floridaNewYorkRegistrationAttested'?: any | null;
    'placement'?: WTPrizeGamePlacement;
    static discriminator: string | undefined;
    static attributeTypeMap: Array<{
        name: string;
        baseName: string;
        type: string;
    }>;
    static getAttributeTypeMap(): any;
}
