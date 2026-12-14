"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WTTwoFactorSetup = void 0;
class WTTwoFactorSetup extends null {
    static getAttributeTypeMap() {
        return super.getAttributeTypeMap().concat(WTTwoFactorSetup.attributeTypeMap);
    }
}
exports.WTTwoFactorSetup = WTTwoFactorSetup;
WTTwoFactorSetup.discriminator = undefined;
WTTwoFactorSetup.attributeTypeMap = [
    {
        "name": "secret",
        "baseName": "secret",
        "type": "any"
    },
    {
        "name": "otpauthURL",
        "baseName": "otpauthURL",
        "type": "any"
    },
    {
        "name": "qrCodeDataURL",
        "baseName": "qrCodeDataURL",
        "type": "any"
    }
];
//# sourceMappingURL=wTTwoFactorSetup.js.map