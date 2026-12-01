import { WTPrizeGamePlacement } from './wTPrizeGamePlacement';
import { WTPrizeGamePlayLimitPeriod } from './wTPrizeGamePlayLimitPeriod';
import { WTPrizeGameState } from './wTPrizeGameState';
import { WTPrizeGameTrigger } from './wTPrizeGameTrigger';
import { WTPrizeGameType } from './wTPrizeGameType';
export declare class WTPrizeGameActivePromotion extends null<String, any> {
    'active': any | null;
    'promotionID'?: any | null;
    'gameType'?: WTPrizeGameType;
    'triggerType'?: WTPrizeGameTrigger;
    'sponsorName'?: any | null;
    'sponsorLegalName'?: any | null;
    'sponsorAddress'?: any | null;
    'sponsorState'?: any | null;
    'isPlatformSponsor'?: any | null;
    'freePlayLocation'?: any | null;
    'title'?: any | null;
    'oddsDisclosure'?: any | null;
    'minimumAge'?: any | null;
    'startDate'?: any | null;
    'endDate'?: any | null;
    'timeZone'?: any | null;
    'perGuestPlayLimit'?: any | null;
    'playLimitPeriod'?: WTPrizeGamePlayLimitPeriod;
    'playsRemaining'?: any | null;
    'prizes'?: any | null;
    'items'?: any | null;
    'excludedStates'?: any | null;
    'noPurchaseNecessary'?: any | null;
    'state'?: WTPrizeGameState;
    'placement'?: WTPrizeGamePlacement;
    static discriminator: string | undefined;
    static attributeTypeMap: Array<{
        name: string;
        baseName: string;
        type: string;
    }>;
    static getAttributeTypeMap(): any;
}
