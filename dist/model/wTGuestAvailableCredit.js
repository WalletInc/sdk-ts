"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WTGuestAvailableCredit = void 0;
class WTGuestAvailableCredit extends null {
    static getAttributeTypeMap() {
        return super.getAttributeTypeMap().concat(WTGuestAvailableCredit.attributeTypeMap);
    }
}
exports.WTGuestAvailableCredit = WTGuestAvailableCredit;
WTGuestAvailableCredit.discriminator = undefined;
WTGuestAvailableCredit.attributeTypeMap = [
    {
        "name": "creditID",
        "baseName": "creditID",
        "type": "any"
    },
    {
        "name": "balanceCents",
        "baseName": "balanceCents",
        "type": "any"
    },
    {
        "name": "isHeld",
        "baseName": "isHeld",
        "type": "any"
    }
];
//# sourceMappingURL=wTGuestAvailableCredit.js.map