"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WTAuthenticationVerifyEmail = void 0;
class WTAuthenticationVerifyEmail extends null {
    static getAttributeTypeMap() {
        return super.getAttributeTypeMap().concat(WTAuthenticationVerifyEmail.attributeTypeMap);
    }
}
exports.WTAuthenticationVerifyEmail = WTAuthenticationVerifyEmail;
WTAuthenticationVerifyEmail.discriminator = undefined;
WTAuthenticationVerifyEmail.attributeTypeMap = [
    {
        "name": "token",
        "baseName": "token",
        "type": "any"
    }
];
//# sourceMappingURL=wTAuthenticationVerifyEmail.js.map