"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WTHoursWindow = void 0;
class WTHoursWindow extends null {
    static getAttributeTypeMap() {
        return super.getAttributeTypeMap().concat(WTHoursWindow.attributeTypeMap);
    }
}
exports.WTHoursWindow = WTHoursWindow;
WTHoursWindow.discriminator = undefined;
WTHoursWindow.attributeTypeMap = [
    {
        "name": "start",
        "baseName": "start",
        "type": "any"
    },
    {
        "name": "end",
        "baseName": "end",
        "type": "any"
    }
];
//# sourceMappingURL=wTHoursWindow.js.map