"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WTTwoFactorSetupRequest = void 0;
class WTTwoFactorSetupRequest extends null {
    static getAttributeTypeMap() {
        return super.getAttributeTypeMap().concat(WTTwoFactorSetupRequest.attributeTypeMap);
    }
}
exports.WTTwoFactorSetupRequest = WTTwoFactorSetupRequest;
WTTwoFactorSetupRequest.discriminator = undefined;
WTTwoFactorSetupRequest.attributeTypeMap = [
    {
        "name": "code",
        "baseName": "code",
        "type": "any"
    }
];
//# sourceMappingURL=wTTwoFactorSetupRequest.js.map