"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WTPrizeGameItem = void 0;
class WTPrizeGameItem extends null {
    static getAttributeTypeMap() {
        return super.getAttributeTypeMap().concat(WTPrizeGameItem.attributeTypeMap);
    }
}
exports.WTPrizeGameItem = WTPrizeGameItem;
WTPrizeGameItem.discriminator = undefined;
WTPrizeGameItem.attributeTypeMap = [
    {
        "name": "id",
        "baseName": "id",
        "type": "any"
    },
    {
        "name": "label",
        "baseName": "label",
        "type": "any"
    },
    {
        "name": "retailValueCents",
        "baseName": "retailValueCents",
        "type": "any"
    },
    {
        "name": "oddsBasisPoints",
        "baseName": "oddsBasisPoints",
        "type": "any"
    },
    {
        "name": "currentOddsBasisPoints",
        "baseName": "currentOddsBasisPoints",
        "type": "any"
    },
    {
        "name": "quantity",
        "baseName": "quantity",
        "type": "any"
    },
    {
        "name": "remaining",
        "baseName": "remaining",
        "type": "any"
    },
    {
        "name": "claimTerms",
        "baseName": "claimTerms",
        "type": "any"
    },
    {
        "name": "claimByDate",
        "baseName": "claimByDate",
        "type": "any"
    }
];
//# sourceMappingURL=wTPrizeGameItem.js.map