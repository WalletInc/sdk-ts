"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WTAuthenticationLoginSecondFactorRequest = void 0;
class WTAuthenticationLoginSecondFactorRequest extends null {
    static getAttributeTypeMap() {
        return super.getAttributeTypeMap().concat(WTAuthenticationLoginSecondFactorRequest.attributeTypeMap);
    }
}
exports.WTAuthenticationLoginSecondFactorRequest = WTAuthenticationLoginSecondFactorRequest;
WTAuthenticationLoginSecondFactorRequest.discriminator = undefined;
WTAuthenticationLoginSecondFactorRequest.attributeTypeMap = [
    {
        "name": "mfaChallenge",
        "baseName": "mfa_challenge",
        "type": "any"
    },
    {
        "name": "mfaCode",
        "baseName": "mfa_code",
        "type": "any"
    },
    {
        "name": "ssoPayload",
        "baseName": "ssoPayload",
        "type": "any"
    },
    {
        "name": "sigPayload",
        "baseName": "sigPayload",
        "type": "any"
    }
];
//# sourceMappingURL=wTAuthenticationLoginSecondFactorRequest.js.map