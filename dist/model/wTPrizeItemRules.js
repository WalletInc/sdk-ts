"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WTPrizeItemRules = void 0;
class WTPrizeItemRules extends null {
    static getAttributeTypeMap() {
        return super.getAttributeTypeMap().concat(WTPrizeItemRules.attributeTypeMap);
    }
}
exports.WTPrizeItemRules = WTPrizeItemRules;
WTPrizeItemRules.discriminator = undefined;
WTPrizeItemRules.attributeTypeMap = [
    {
        "name": "maxLabelLength",
        "baseName": "maxLabelLength",
        "type": "any"
    },
    {
        "name": "maxClaimTermsLength",
        "baseName": "maxClaimTermsLength",
        "type": "any"
    },
    {
        "name": "valueTerms",
        "baseName": "valueTerms",
        "type": "any"
    },
    {
        "name": "restrictedTerms",
        "baseName": "restrictedTerms",
        "type": "any"
    },
    {
        "name": "maxPrizePoolValueCents",
        "baseName": "maxPrizePoolValueCents",
        "type": "any"
    }
];
//# sourceMappingURL=wTPrizeItemRules.js.map