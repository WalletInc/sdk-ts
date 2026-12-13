"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WTOpenNow = void 0;
class WTOpenNow extends null {
    static getAttributeTypeMap() {
        return super.getAttributeTypeMap().concat(WTOpenNow.attributeTypeMap);
    }
}
exports.WTOpenNow = WTOpenNow;
WTOpenNow.discriminator = undefined;
WTOpenNow.attributeTypeMap = [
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
//# sourceMappingURL=wTOpenNow.js.map