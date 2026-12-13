"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WTHours = void 0;
class WTHours extends null {
    static getAttributeTypeMap() {
        return super.getAttributeTypeMap().concat(WTHours.attributeTypeMap);
    }
}
exports.WTHours = WTHours;
WTHours.discriminator = undefined;
WTHours.attributeTypeMap = [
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
//# sourceMappingURL=wTHours.js.map