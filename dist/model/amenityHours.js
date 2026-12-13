"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AmenityHours = void 0;
class AmenityHours {
    static getAttributeTypeMap() {
        return AmenityHours.attributeTypeMap;
    }
}
exports.AmenityHours = AmenityHours;
AmenityHours.discriminator = undefined;
AmenityHours.attributeTypeMap = [
    {
        "name": "timeZone",
        "baseName": "timeZone",
        "type": "any"
    },
    {
        "name": "regular",
        "baseName": "regular",
        "type": "any"
    },
    {
        "name": "special",
        "baseName": "special",
        "type": "any"
    }
];
//# sourceMappingURL=amenityHours.js.map