"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WTSuperUserFreezeMerchantResponse = void 0;
class WTSuperUserFreezeMerchantResponse extends null {
    static getAttributeTypeMap() {
        return super.getAttributeTypeMap().concat(WTSuperUserFreezeMerchantResponse.attributeTypeMap);
    }
}
exports.WTSuperUserFreezeMerchantResponse = WTSuperUserFreezeMerchantResponse;
WTSuperUserFreezeMerchantResponse.discriminator = undefined;
WTSuperUserFreezeMerchantResponse.attributeTypeMap = [
    {
        "name": "frozen",
        "baseName": "frozen",
        "type": "boolean"
    },
    {
        "name": "alreadyFrozen",
        "baseName": "alreadyFrozen",
        "type": "any"
    },
    {
        "name": "purged",
        "baseName": "purged",
        "type": "any"
    },
    {
        "name": "socketsClosed",
        "baseName": "socketsClosed",
        "type": "any"
    },
    {
        "name": "sessionsEnded",
        "baseName": "sessionsEnded",
        "type": "any"
    }
];
//# sourceMappingURL=wTSuperUserFreezeMerchantResponse.js.map