"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WTGuestAvailableCreditRequest = void 0;
class WTGuestAvailableCreditRequest extends null {
    static getAttributeTypeMap() {
        return super.getAttributeTypeMap().concat(WTGuestAvailableCreditRequest.attributeTypeMap);
    }
}
exports.WTGuestAvailableCreditRequest = WTGuestAvailableCreditRequest;
WTGuestAvailableCreditRequest.discriminator = undefined;
WTGuestAvailableCreditRequest.attributeTypeMap = [
    {
        "name": "phoneVerificationToken",
        "baseName": "phoneVerificationToken",
        "type": "any"
    },
    {
        "name": "merchantID",
        "baseName": "merchantID",
        "type": "any"
    }
];
//# sourceMappingURL=wTGuestAvailableCreditRequest.js.map