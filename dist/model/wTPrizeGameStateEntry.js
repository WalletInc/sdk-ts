"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WTPrizeGameStateEntry = void 0;
class WTPrizeGameStateEntry extends null {
    static getAttributeTypeMap() {
        return super.getAttributeTypeMap().concat(WTPrizeGameStateEntry.attributeTypeMap);
    }
}
exports.WTPrizeGameStateEntry = WTPrizeGameStateEntry;
WTPrizeGameStateEntry.discriminator = undefined;
WTPrizeGameStateEntry.attributeTypeMap = [
    {
        "name": "promotionID",
        "baseName": "promotionID",
        "type": "any"
    },
    {
        "name": "state",
        "baseName": "state",
        "type": "WTPrizeGameState"
    }
];
//# sourceMappingURL=wTPrizeGameStateEntry.js.map