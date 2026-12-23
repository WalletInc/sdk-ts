"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SeatCount = void 0;
class SeatCount extends null {
    static getAttributeTypeMap() {
        return super.getAttributeTypeMap().concat(SeatCount.attributeTypeMap);
    }
}
exports.SeatCount = SeatCount;
SeatCount.discriminator = undefined;
SeatCount.attributeTypeMap = [
    {
        "name": "count",
        "baseName": "count",
        "type": "any"
    },
    {
        "name": "seats",
        "baseName": "seats",
        "type": "any"
    }
];
//# sourceMappingURL=seatCount.js.map