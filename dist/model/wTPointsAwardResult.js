"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WTPointsAwardResult = void 0;
class WTPointsAwardResult extends null {
    static getAttributeTypeMap() {
        return super.getAttributeTypeMap().concat(WTPointsAwardResult.attributeTypeMap);
    }
}
exports.WTPointsAwardResult = WTPointsAwardResult;
WTPointsAwardResult.discriminator = undefined;
WTPointsAwardResult.attributeTypeMap = [
    {
        "name": "skipped",
        "baseName": "skipped",
        "type": "WTPointsSkipReason"
    },
    {
        "name": "entryID",
        "baseName": "entryID",
        "type": "any"
    },
    {
        "name": "pointsAwarded",
        "baseName": "pointsAwarded",
        "type": "any"
    },
    {
        "name": "balance",
        "baseName": "balance",
        "type": "any"
    },
    {
        "name": "lifetimeEarned",
        "baseName": "lifetimeEarned",
        "type": "any"
    },
    {
        "name": "earned12Months",
        "baseName": "earned12Months",
        "type": "any"
    },
    {
        "name": "previousTierID",
        "baseName": "previousTierID",
        "type": "any"
    },
    {
        "name": "newTierID",
        "baseName": "newTierID",
        "type": "any"
    },
    {
        "name": "tierChanged",
        "baseName": "tierChanged",
        "type": "any"
    },
    {
        "name": "newTierName",
        "baseName": "newTierName",
        "type": "any"
    },
    {
        "name": "replayed",
        "baseName": "replayed",
        "type": "any"
    }
];
//# sourceMappingURL=wTPointsAwardResult.js.map