"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WTPrizePromotionItem = void 0;
class WTPrizePromotionItem extends null {
    static getAttributeTypeMap() {
        return super.getAttributeTypeMap().concat(WTPrizePromotionItem.attributeTypeMap);
    }
}
exports.WTPrizePromotionItem = WTPrizePromotionItem;
WTPrizePromotionItem.discriminator = undefined;
WTPrizePromotionItem.attributeTypeMap = [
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
        "name": "quantity",
        "baseName": "quantity",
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
    },
    {
        "name": "id",
        "baseName": "id",
        "type": "any"
    },
    {
        "name": "remaining",
        "baseName": "remaining",
        "type": "any"
    },
    {
        "name": "advertisementCreditID",
        "baseName": "advertisementCreditID",
        "type": "any"
    }
];
//# sourceMappingURL=wTPrizePromotionItem.js.map