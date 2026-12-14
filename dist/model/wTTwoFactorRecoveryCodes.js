"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WTTwoFactorRecoveryCodes = void 0;
class WTTwoFactorRecoveryCodes extends null {
    static getAttributeTypeMap() {
        return super.getAttributeTypeMap().concat(WTTwoFactorRecoveryCodes.attributeTypeMap);
    }
}
exports.WTTwoFactorRecoveryCodes = WTTwoFactorRecoveryCodes;
WTTwoFactorRecoveryCodes.discriminator = undefined;
WTTwoFactorRecoveryCodes.attributeTypeMap = [
    {
        "name": "recoveryCodes",
        "baseName": "recoveryCodes",
        "type": "any"
    }
];
//# sourceMappingURL=wTTwoFactorRecoveryCodes.js.map