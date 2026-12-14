"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WTSuperUserActiveEmployee = void 0;
class WTSuperUserActiveEmployee extends null {
    static getAttributeTypeMap() {
        return super.getAttributeTypeMap().concat(WTSuperUserActiveEmployee.attributeTypeMap);
    }
}
exports.WTSuperUserActiveEmployee = WTSuperUserActiveEmployee;
WTSuperUserActiveEmployee.discriminator = undefined;
WTSuperUserActiveEmployee.attributeTypeMap = [
    {
        "name": "employeeID",
        "baseName": "employeeID",
        "type": "string"
    },
    {
        "name": "firstName",
        "baseName": "firstName",
        "type": "string"
    },
    {
        "name": "lastName",
        "baseName": "lastName",
        "type": "string"
    },
    {
        "name": "email",
        "baseName": "email",
        "type": "string"
    },
    {
        "name": "merchantID",
        "baseName": "merchantID",
        "type": "string"
    },
    {
        "name": "companyName",
        "baseName": "companyName",
        "type": "string"
    },
    {
        "name": "planNickname",
        "baseName": "planNickname",
        "type": "string"
    },
    {
        "name": "isFrozen",
        "baseName": "isFrozen",
        "type": "boolean"
    },
    {
        "name": "connectedAt",
        "baseName": "connectedAt",
        "type": "any"
    },
    {
        "name": "ip",
        "baseName": "ip",
        "type": "string"
    },
    {
        "name": "host",
        "baseName": "host",
        "type": "any"
    },
    {
        "name": "isWalletStaff",
        "baseName": "isWalletStaff",
        "type": "any"
    }
];
//# sourceMappingURL=wTSuperUserActiveEmployee.js.map