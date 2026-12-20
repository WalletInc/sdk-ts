"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WTGuestReleaseCheckoutRequest = void 0;
class WTGuestReleaseCheckoutRequest extends null {
    static getAttributeTypeMap() {
        return super.getAttributeTypeMap().concat(WTGuestReleaseCheckoutRequest.attributeTypeMap);
    }
}
exports.WTGuestReleaseCheckoutRequest = WTGuestReleaseCheckoutRequest;
WTGuestReleaseCheckoutRequest.discriminator = undefined;
WTGuestReleaseCheckoutRequest.attributeTypeMap = [
    {
        "name": "phoneVerificationToken",
        "baseName": "phoneVerificationToken",
        "type": "any"
    },
    {
        "name": "orderID",
        "baseName": "orderID",
        "type": "any"
    }
];
//# sourceMappingURL=wTGuestReleaseCheckoutRequest.js.map