"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WTAuthenticationResendVerification = void 0;
class WTAuthenticationResendVerification extends null {
    static getAttributeTypeMap() {
        return super.getAttributeTypeMap().concat(WTAuthenticationResendVerification.attributeTypeMap);
    }
}
exports.WTAuthenticationResendVerification = WTAuthenticationResendVerification;
WTAuthenticationResendVerification.discriminator = undefined;
WTAuthenticationResendVerification.attributeTypeMap = [
    {
        "name": "email",
        "baseName": "email",
        "type": "any"
    },
    {
        "name": "turnstileToken",
        "baseName": "turnstile_token",
        "type": "string"
    }
];
//# sourceMappingURL=wTAuthenticationResendVerification.js.map