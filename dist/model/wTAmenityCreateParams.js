"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WTAmenityCreateParams = void 0;
class WTAmenityCreateParams extends null {
    static getAttributeTypeMap() {
        return super.getAttributeTypeMap().concat(WTAmenityCreateParams.attributeTypeMap);
    }
}
exports.WTAmenityCreateParams = WTAmenityCreateParams;
WTAmenityCreateParams.discriminator = undefined;
WTAmenityCreateParams.attributeTypeMap = [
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
        "name": "location",
        "baseName": "location",
        "type": "any"
    },
    {
        "name": "access",
        "baseName": "access",
        "type": "AmenityAccess"
    }
];
//# sourceMappingURL=wTAmenityCreateParams.js.map