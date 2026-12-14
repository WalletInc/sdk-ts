"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WTTwoFactorCode = void 0;
class WTTwoFactorCode extends null {
    static getAttributeTypeMap() {
        return super.getAttributeTypeMap().concat(WTTwoFactorCode.attributeTypeMap);
    }
}
exports.WTTwoFactorCode = WTTwoFactorCode;
WTTwoFactorCode.discriminator = undefined;
WTTwoFactorCode.attributeTypeMap = [
    {
        "name": "code",
        "baseName": "code",
        "type": "any"
    }
];
//# sourceMappingURL=wTTwoFactorCode.js.map