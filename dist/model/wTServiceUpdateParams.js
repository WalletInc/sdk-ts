"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WTServiceUpdateParams = void 0;
class WTServiceUpdateParams extends null {
    static getAttributeTypeMap() {
        return super.getAttributeTypeMap().concat(WTServiceUpdateParams.attributeTypeMap);
    }
}
exports.WTServiceUpdateParams = WTServiceUpdateParams;
WTServiceUpdateParams.discriminator = undefined;
WTServiceUpdateParams.attributeTypeMap = [
    {
        "name": "ageRestriction",
        "baseName": "ageRestriction",
        "type": "WTAgeRestriction"
    },
    {
        "name": "idCheckOnHandoff",
        "baseName": "idCheckOnHandoff",
        "type": "boolean"
    },
    {
        "name": "isSoldOut",
        "baseName": "isSoldOut",
        "type": "boolean"
    },
    {
        "name": "soldOutUntil",
        "baseName": "soldOutUntil",
        "type": "Date"
    },
    {
        "name": "fulfillmentModes",
        "baseName": "fulfillmentModes",
        "type": "any"
    },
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
        "name": "durationMinutes",
        "baseName": "durationMinutes",
        "type": "any"
    },
    {
        "name": "isPriceFrom",
        "baseName": "isPriceFrom",
        "type": "boolean"
    },
    {
        "name": "priceAmount",
        "baseName": "priceAmount",
        "type": "number"
    },
    {
        "name": "currency",
        "baseName": "currency",
        "type": "any"
    },
    {
        "name": "isBuyable",
        "baseName": "isBuyable",
        "type": "boolean"
    },
    {
        "name": "taxBehavior",
        "baseName": "taxBehavior",
        "type": "ProductTaxBehavior"
    }
];
//# sourceMappingURL=wTServiceUpdateParams.js.map