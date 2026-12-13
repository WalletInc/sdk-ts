"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WTPrizePromotion = void 0;
class WTPrizePromotion extends null {
    static getAttributeTypeMap() {
        return super.getAttributeTypeMap().concat(WTPrizePromotion.attributeTypeMap);
    }
}
exports.WTPrizePromotion = WTPrizePromotion;
WTPrizePromotion.discriminator = undefined;
WTPrizePromotion.attributeTypeMap = [
    {
        "name": "gameType",
        "baseName": "gameType",
        "type": "WTPrizeGameType"
    },
    {
        "name": "title",
        "baseName": "title",
        "type": "any"
    },
    {
        "name": "winOdds",
        "baseName": "winOdds",
        "type": "any"
    },
    {
        "name": "prizeTiers",
        "baseName": "prizeTiers",
        "type": "any"
    },
    {
        "name": "items",
        "baseName": "items",
        "type": "any"
    },
    {
        "name": "noRestrictedItemsAttested",
        "baseName": "noRestrictedItemsAttested",
        "type": "any"
    },
    {
        "name": "sponsorTermsAccepted",
        "baseName": "sponsorTermsAccepted",
        "type": "any"
    },
    {
        "name": "sponsorLegalName",
        "baseName": "sponsorLegalName",
        "type": "any"
    },
    {
        "name": "freePlayLocation",
        "baseName": "freePlayLocation",
        "type": "any"
    },
    {
        "name": "paymentDesignID",
        "baseName": "paymentDesignID",
        "type": "any"
    },
    {
        "name": "perGuestPlayLimit",
        "baseName": "perGuestPlayLimit",
        "type": "any"
    },
    {
        "name": "playLimitPeriod",
        "baseName": "playLimitPeriod",
        "type": "WTPrizeGamePlayLimitPeriod"
    },
    {
        "name": "startDate",
        "baseName": "startDate",
        "type": "any"
    },
    {
        "name": "endDate",
        "baseName": "endDate",
        "type": "any"
    },
    {
        "name": "timeZone",
        "baseName": "timeZone",
        "type": "any"
    },
    {
        "name": "triggerType",
        "baseName": "triggerType",
        "type": "WTPrizeGameTrigger"
    },
    {
        "name": "minimumAge",
        "baseName": "minimumAge",
        "type": "any"
    },
    {
        "name": "registrationAttested",
        "baseName": "registrationAttested",
        "type": "any"
    },
    {
        "name": "largePoolStates",
        "baseName": "largePoolStates",
        "type": "WTPrizePromotionLargePoolStates"
    },
    {
        "name": "floridaNewYorkRegistrationAttested",
        "baseName": "floridaNewYorkRegistrationAttested",
        "type": "any"
    },
    {
        "name": "placement",
        "baseName": "placement",
        "type": "WTPrizeGamePlacement"
    },
    {
        "name": "id",
        "baseName": "id",
        "type": "any"
    },
    {
        "name": "excludedStates",
        "baseName": "excludedStates",
        "type": "any"
    },
    {
        "name": "sponsorTermsAcceptedAt",
        "baseName": "sponsorTermsAcceptedAt",
        "type": "any"
    },
    {
        "name": "sponsorAddress",
        "baseName": "sponsorAddress",
        "type": "any"
    },
    {
        "name": "sponsorState",
        "baseName": "sponsorState",
        "type": "any"
    },
    {
        "name": "merchantID",
        "baseName": "merchantID",
        "type": "any"
    },
    {
        "name": "isActive",
        "baseName": "isActive",
        "type": "any"
    },
    {
        "name": "totalPrizePoolValue",
        "baseName": "totalPrizePoolValue",
        "type": "any"
    },
    {
        "name": "oddsDisclosure",
        "baseName": "oddsDisclosure",
        "type": "any"
    },
    {
        "name": "rulesUpdatedAt",
        "baseName": "rulesUpdatedAt",
        "type": "any"
    }
];
//# sourceMappingURL=wTPrizePromotion.js.map