"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WTItemPhoto = void 0;
class WTItemPhoto extends null {
    static getAttributeTypeMap() {
        return super.getAttributeTypeMap().concat(WTItemPhoto.attributeTypeMap);
    }
}
exports.WTItemPhoto = WTItemPhoto;
WTItemPhoto.discriminator = undefined;
WTItemPhoto.attributeTypeMap = [
    {
        "name": "mediaURL",
        "baseName": "mediaURL",
        "type": "any"
    },
    {
        "name": "altText",
        "baseName": "altText",
        "type": "any"
    }
];
//# sourceMappingURL=wTItemPhoto.js.map