"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Lounge = void 0;
class Lounge extends null {
    static getAttributeTypeMap() {
        return super.getAttributeTypeMap().concat(Lounge.attributeTypeMap);
    }
}
exports.Lounge = Lounge;
Lounge.discriminator = undefined;
Lounge.attributeTypeMap = [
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
        "type": "any"
    },
    {
        "name": "mediaURL",
        "baseName": "mediaURL",
        "type": "any"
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
        "name": "priceLevel",
        "baseName": "priceLevel",
        "type": "any"
    },
    {
        "name": "dressCode",
        "baseName": "dressCode",
        "type": "DiningDressCode"
    },
    {
        "name": "ageLimit",
        "baseName": "ageLimit",
        "type": "GamingAgeLimit"
    },
    {
        "name": "coverChargeCents",
        "baseName": "coverChargeCents",
        "type": "any"
    },
    {
        "name": "id",
        "baseName": "id",
        "type": "AmenityId"
    },
    {
        "name": "createdAt",
        "baseName": "createdAt",
        "type": "any"
    },
    {
        "name": "updatedAt",
        "baseName": "updatedAt",
        "type": "any"
    },
    {
        "name": "isActive",
        "baseName": "isActive",
        "type": "any"
    },
    {
        "name": "openNow",
        "baseName": "openNow",
        "type": "AmenityOpenNow"
    },
    {
        "name": "merchantID",
        "baseName": "merchantID",
        "type": "string"
    }
];
//# sourceMappingURL=lounge.js.map