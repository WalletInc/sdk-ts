"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RoomRate = void 0;
class RoomRate extends null {
    static getAttributeTypeMap() {
        return super.getAttributeTypeMap().concat(RoomRate.attributeTypeMap);
    }
}
exports.RoomRate = RoomRate;
RoomRate.discriminator = undefined;
RoomRate.attributeTypeMap = [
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
        "name": "sleeps",
        "baseName": "sleeps",
        "type": "any"
    },
    {
        "name": "bedType",
        "baseName": "bedType",
        "type": "any"
    },
    {
        "name": "roomSize",
        "baseName": "roomSize",
        "type": "any"
    },
    {
        "name": "roomSizeUnit",
        "baseName": "roomSizeUnit",
        "type": "RoomRateRoomSizeUnit"
    },
    {
        "name": "roomAmenities",
        "baseName": "roomAmenities",
        "type": "any"
    },
    {
        "name": "isPriceFrom",
        "baseName": "isPriceFrom",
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
        "name": "merchantID",
        "baseName": "merchantID",
        "type": "string"
    }
];
//# sourceMappingURL=roomRate.js.map