"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WTNewsArticleUpdateParams = void 0;
class WTNewsArticleUpdateParams extends null {
    static getAttributeTypeMap() {
        return super.getAttributeTypeMap().concat(WTNewsArticleUpdateParams.attributeTypeMap);
    }
}
exports.WTNewsArticleUpdateParams = WTNewsArticleUpdateParams;
WTNewsArticleUpdateParams.discriminator = undefined;
WTNewsArticleUpdateParams.attributeTypeMap = [
    {
        "name": "title",
        "baseName": "title",
        "type": "string"
    },
    {
        "name": "orderNumber",
        "baseName": "orderNumber",
        "type": "number"
    },
    {
        "name": "body",
        "baseName": "body",
        "type": "string"
    },
    {
        "name": "url",
        "baseName": "url",
        "type": "string"
    },
    {
        "name": "mediaURL",
        "baseName": "mediaURL",
        "type": "string"
    },
    {
        "name": "publishedDate",
        "baseName": "publishedDate",
        "type": "Date"
    },
    {
        "name": "isPinned",
        "baseName": "isPinned",
        "type": "boolean"
    }
];
//# sourceMappingURL=wTNewsArticleUpdateParams.js.map