"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WTNewsArticleCreateParams = void 0;
class WTNewsArticleCreateParams extends null {
    static getAttributeTypeMap() {
        return super.getAttributeTypeMap().concat(WTNewsArticleCreateParams.attributeTypeMap);
    }
}
exports.WTNewsArticleCreateParams = WTNewsArticleCreateParams;
WTNewsArticleCreateParams.discriminator = undefined;
WTNewsArticleCreateParams.attributeTypeMap = [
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
//# sourceMappingURL=wTNewsArticleCreateParams.js.map