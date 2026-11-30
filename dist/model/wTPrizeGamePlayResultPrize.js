"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WTPrizeGamePlayResultPrize = void 0;
class WTPrizeGamePlayResultPrize {
    static getAttributeTypeMap() {
        return WTPrizeGamePlayResultPrize.attributeTypeMap;
    }
}
exports.WTPrizeGamePlayResultPrize = WTPrizeGamePlayResultPrize;
WTPrizeGamePlayResultPrize.discriminator = undefined;
WTPrizeGamePlayResultPrize.attributeTypeMap = [
    {
        "name": "claimByDate",
        "baseName": "claimByDate",
        "type": "any"
    },
    {
        "name": "claimTerms",
        "baseName": "claimTerms",
        "type": "any"
    },
    {
        "name": "itemID",
        "baseName": "itemID",
        "type": "any"
    },
    {
        "name": "title",
        "baseName": "title",
        "type": "any"
    },
    {
        "name": "scanID",
        "baseName": "scanID",
        "type": "any"
    },
    {
        "name": "advertisementCreditID",
        "baseName": "advertisementCreditID",
        "type": "any"
    }
];
//# sourceMappingURL=wTPrizeGamePlayResultPrize.js.map