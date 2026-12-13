"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WTHoursSpecialDate = void 0;
class WTHoursSpecialDate extends null {
    static getAttributeTypeMap() {
        return super.getAttributeTypeMap().concat(WTHoursSpecialDate.attributeTypeMap);
    }
}
exports.WTHoursSpecialDate = WTHoursSpecialDate;
WTHoursSpecialDate.discriminator = undefined;
WTHoursSpecialDate.attributeTypeMap = [
    {
        "name": "date",
        "baseName": "date",
        "type": "any"
    },
    {
        "name": "closed",
        "baseName": "closed",
        "type": "any"
    },
    {
        "name": "windows",
        "baseName": "windows",
        "type": "any"
    }
];
//# sourceMappingURL=wTHoursSpecialDate.js.map