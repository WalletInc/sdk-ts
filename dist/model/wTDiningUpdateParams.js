"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WTDiningUpdateParams = void 0;
class WTDiningUpdateParams extends null {
    static getAttributeTypeMap() {
        return super.getAttributeTypeMap().concat(WTDiningUpdateParams.attributeTypeMap);
    }
}
exports.WTDiningUpdateParams = WTDiningUpdateParams;
WTDiningUpdateParams.discriminator = undefined;
WTDiningUpdateParams.attributeTypeMap = [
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
        "name": "cuisine",
        "baseName": "cuisine",
        "type": "any"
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
        "name": "menuURL",
        "baseName": "menuURL",
        "type": "any"
    }
];
//# sourceMappingURL=wTDiningUpdateParams.js.map