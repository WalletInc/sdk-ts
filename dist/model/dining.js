"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Dining = void 0;
class Dining extends null {
    static getAttributeTypeMap() {
        return super.getAttributeTypeMap().concat(Dining.attributeTypeMap);
    }
}
exports.Dining = Dining;
Dining.discriminator = undefined;
Dining.attributeTypeMap = [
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
//# sourceMappingURL=dining.js.map