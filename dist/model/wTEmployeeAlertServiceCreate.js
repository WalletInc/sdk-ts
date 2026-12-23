"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WTEmployeeAlertServiceCreate = void 0;
class WTEmployeeAlertServiceCreate extends null {
    static getAttributeTypeMap() {
        return super.getAttributeTypeMap().concat(WTEmployeeAlertServiceCreate.attributeTypeMap);
    }
}
exports.WTEmployeeAlertServiceCreate = WTEmployeeAlertServiceCreate;
WTEmployeeAlertServiceCreate.discriminator = undefined;
WTEmployeeAlertServiceCreate.attributeTypeMap = [
    {
        "name": "employeeID",
        "baseName": "employeeID",
        "type": "string"
    },
    {
        "name": "title",
        "baseName": "title",
        "type": "string"
    },
    {
        "name": "message",
        "baseName": "message",
        "type": "string"
    },
    {
        "name": "s3Bucket",
        "baseName": "S3Bucket",
        "type": "string"
    },
    {
        "name": "s3Key",
        "baseName": "S3Key",
        "type": "string"
    },
    {
        "name": "fileSizeBytes",
        "baseName": "fileSizeBytes",
        "type": "number"
    },
    {
        "name": "status",
        "baseName": "status",
        "type": "WTEmployeeAlertStatus"
    }
];
//# sourceMappingURL=wTEmployeeAlertServiceCreate.js.map