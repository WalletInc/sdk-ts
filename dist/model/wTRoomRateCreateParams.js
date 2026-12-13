"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WTRoomRateCreateParams = void 0;
class WTRoomRateCreateParams extends null {
    static getAttributeTypeMap() {
        return super.getAttributeTypeMap().concat(WTRoomRateCreateParams.attributeTypeMap);
    }
}
exports.WTRoomRateCreateParams = WTRoomRateCreateParams;
WTRoomRateCreateParams.discriminator = undefined;
WTRoomRateCreateParams.attributeTypeMap = [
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
        "type": "boolean"
    }
];
//# sourceMappingURL=wTRoomRateCreateParams.js.map