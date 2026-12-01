"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WTPointsAdjustResult = void 0;
class WTPointsAdjustResult extends null {
    static getAttributeTypeMap() {
        return super.getAttributeTypeMap().concat(WTPointsAdjustResult.attributeTypeMap);
    }
}
exports.WTPointsAdjustResult = WTPointsAdjustResult;
WTPointsAdjustResult.discriminator = undefined;
WTPointsAdjustResult.attributeTypeMap = [
    {
        "name": "entryID",
        "baseName": "entryID",
        "type": "any"
    },
    {
        "name": "balance",
        "baseName": "balance",
        "type": "any"
    },
    {
        "name": "replayed",
        "baseName": "replayed",
        "type": "any"
    }
];
//# sourceMappingURL=wTPointsAdjustResult.js.map