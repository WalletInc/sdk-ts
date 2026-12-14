"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WTTwoFactorStatus = void 0;
class WTTwoFactorStatus extends null {
    static getAttributeTypeMap() {
        return super.getAttributeTypeMap().concat(WTTwoFactorStatus.attributeTypeMap);
    }
}
exports.WTTwoFactorStatus = WTTwoFactorStatus;
WTTwoFactorStatus.discriminator = undefined;
WTTwoFactorStatus.attributeTypeMap = [
    {
        "name": "enabled",
        "baseName": "enabled",
        "type": "any"
    },
    {
        "name": "required",
        "baseName": "required",
        "type": "any"
    },
    {
        "name": "recoveryCodesRemaining",
        "baseName": "recoveryCodesRemaining",
        "type": "any"
    }
];
//# sourceMappingURL=wTTwoFactorStatus.js.map