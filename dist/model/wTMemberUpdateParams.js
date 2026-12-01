"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WTMemberUpdateParams = void 0;
class WTMemberUpdateParams extends null {
    static getAttributeTypeMap() {
        return super.getAttributeTypeMap().concat(WTMemberUpdateParams.attributeTypeMap);
    }
}
exports.WTMemberUpdateParams = WTMemberUpdateParams;
WTMemberUpdateParams.discriminator = undefined;
WTMemberUpdateParams.attributeTypeMap = [
    {
        "name": "memberID",
        "baseName": "memberID",
        "type": "any"
    },
    {
        "name": "firstName",
        "baseName": "firstName",
        "type": "any"
    },
    {
        "name": "lastName",
        "baseName": "lastName",
        "type": "any"
    },
    {
        "name": "membershipTierID",
        "baseName": "membershipTierID",
        "type": "string"
    },
    {
        "name": "mobileNumber",
        "baseName": "mobileNumber",
        "type": "any"
    },
    {
        "name": "email",
        "baseName": "email",
        "type": "any"
    },
    {
        "name": "birthday",
        "baseName": "birthday",
        "type": "any"
    },
    {
        "name": "pointsAccrued",
        "baseName": "pointsAccrued",
        "type": "any"
    }
];
//# sourceMappingURL=wTMemberUpdateParams.js.map