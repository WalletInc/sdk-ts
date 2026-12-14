"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WTTwoFactorDisable = void 0;
class WTTwoFactorDisable extends null {
    static getAttributeTypeMap() {
        return super.getAttributeTypeMap().concat(WTTwoFactorDisable.attributeTypeMap);
    }
}
exports.WTTwoFactorDisable = WTTwoFactorDisable;
WTTwoFactorDisable.discriminator = undefined;
WTTwoFactorDisable.attributeTypeMap = [
    {
        "name": "password",
        "baseName": "password",
        "type": "any"
    },
    {
        "name": "code",
        "baseName": "code",
        "type": "any"
    }
];
//# sourceMappingURL=wTTwoFactorDisable.js.map