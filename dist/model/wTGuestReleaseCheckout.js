"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WTGuestReleaseCheckout = void 0;
class WTGuestReleaseCheckout extends null {
    static getAttributeTypeMap() {
        return super.getAttributeTypeMap().concat(WTGuestReleaseCheckout.attributeTypeMap);
    }
}
exports.WTGuestReleaseCheckout = WTGuestReleaseCheckout;
WTGuestReleaseCheckout.discriminator = undefined;
WTGuestReleaseCheckout.attributeTypeMap = [
    {
        "name": "released",
        "baseName": "released",
        "type": "any"
    },
    {
        "name": "orderStatus",
        "baseName": "orderStatus",
        "type": "any"
    }
];
//# sourceMappingURL=wTGuestReleaseCheckout.js.map