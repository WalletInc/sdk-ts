"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AmenityOpenNow = void 0;
class AmenityOpenNow {
    static getAttributeTypeMap() {
        return AmenityOpenNow.attributeTypeMap;
    }
}
exports.AmenityOpenNow = AmenityOpenNow;
AmenityOpenNow.discriminator = undefined;
AmenityOpenNow.attributeTypeMap = [
    {
        "name": "isOpen",
        "baseName": "isOpen",
        "type": "any"
    },
    {
        "name": "changesAt",
        "baseName": "changesAt",
        "type": "any"
    },
    {
        "name": "changesAtLocal",
        "baseName": "changesAtLocal",
        "type": "any"
    }
];
//# sourceMappingURL=amenityOpenNow.js.map