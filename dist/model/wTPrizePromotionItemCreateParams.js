"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WTPrizePromotionItemCreateParams = void 0;
class WTPrizePromotionItemCreateParams extends null {
    static getAttributeTypeMap() {
        return super.getAttributeTypeMap().concat(WTPrizePromotionItemCreateParams.attributeTypeMap);
    }
}
exports.WTPrizePromotionItemCreateParams = WTPrizePromotionItemCreateParams;
WTPrizePromotionItemCreateParams.discriminator = undefined;
WTPrizePromotionItemCreateParams.attributeTypeMap = [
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
    }
];
//# sourceMappingURL=wTPrizePromotionItemCreateParams.js.map