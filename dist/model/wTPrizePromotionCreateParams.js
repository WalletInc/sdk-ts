"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WTPrizePromotionCreateParams = void 0;
class WTPrizePromotionCreateParams extends null {
    static getAttributeTypeMap() {
        return super.getAttributeTypeMap().concat(WTPrizePromotionCreateParams.attributeTypeMap);
    }
}
exports.WTPrizePromotionCreateParams = WTPrizePromotionCreateParams;
WTPrizePromotionCreateParams.discriminator = undefined;
WTPrizePromotionCreateParams.attributeTypeMap = [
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
    }
];
//# sourceMappingURL=wTPrizePromotionCreateParams.js.map