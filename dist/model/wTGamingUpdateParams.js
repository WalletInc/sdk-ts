"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WTGamingUpdateParams = void 0;
class WTGamingUpdateParams extends null {
    static getAttributeTypeMap() {
        return super.getAttributeTypeMap().concat(WTGamingUpdateParams.attributeTypeMap);
    }
}
exports.WTGamingUpdateParams = WTGamingUpdateParams;
WTGamingUpdateParams.discriminator = undefined;
WTGamingUpdateParams.attributeTypeMap = [
    {
        "name": "title",
        "baseName": "title",
        "type": "any"
    },
    {
        "name": "description",
        "baseName": "description",
        "type": "any"
    },
    {
        "name": "displayedPrice",
        "baseName": "displayedPrice",
        "type": "any"
    },
    {
        "name": "orderNumber",
        "baseName": "orderNumber",
        "type": "number"
    },
    {
        "name": "mediaURL",
        "baseName": "mediaURL",
        "type": "string"
    },
    {
        "name": "additionalInfoURL",
        "baseName": "additionalInfoURL",
        "type": "any"
    },
    {
        "name": "actionType",
        "baseName": "actionType",
        "type": "AmenityActionType"
    },
    {
        "name": "photos",
        "baseName": "photos",
        "type": "any"
    },
    {
        "name": "badge",
        "baseName": "badge",
        "type": "AmenityBadge"
    },
    {
        "name": "showFrom",
        "baseName": "showFrom",
        "type": "any"
    },
    {
        "name": "showUntil",
        "baseName": "showUntil",
        "type": "any"
    },
    {
        "name": "hours",
        "baseName": "hours",
        "type": "AmenityHours"
    },
    {
        "name": "ageLimit",
        "baseName": "ageLimit",
        "type": "GamingAgeLimit"
    },
    {
        "name": "gameType",
        "baseName": "gameType",
        "type": "any"
    },
    {
        "name": "minBetCents",
        "baseName": "minBetCents",
        "type": "any"
    },
    {
        "name": "maxBetCents",
        "baseName": "maxBetCents",
        "type": "any"
    },
    {
        "name": "location",
        "baseName": "location",
        "type": "any"
    }
];
//# sourceMappingURL=wTGamingUpdateParams.js.map