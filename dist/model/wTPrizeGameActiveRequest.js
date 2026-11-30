"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WTPrizeGameActiveRequest = void 0;
class WTPrizeGameActiveRequest extends null {
    static getAttributeTypeMap() {
        return super.getAttributeTypeMap().concat(WTPrizeGameActiveRequest.attributeTypeMap);
    }
}
exports.WTPrizeGameActiveRequest = WTPrizeGameActiveRequest;
WTPrizeGameActiveRequest.discriminator = undefined;
WTPrizeGameActiveRequest.attributeTypeMap = [
    {
        "name": "gameType",
        "baseName": "gameType",
        "type": "WTPrizeGameType"
    },
    {
        "name": "phoneVerificationToken",
        "baseName": "phoneVerificationToken",
        "type": "any"
    }
];
//# sourceMappingURL=wTPrizeGameActiveRequest.js.map