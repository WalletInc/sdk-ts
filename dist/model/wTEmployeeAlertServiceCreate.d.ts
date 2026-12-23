import { WTEmployeeAlertStatus } from './wTEmployeeAlertStatus';
export declare class WTEmployeeAlertServiceCreate extends null<String, any> {
    'employeeID': string;
    'title': string;
    'message': string;
    's3Bucket'?: string;
    's3Key'?: string;
    'fileSizeBytes'?: number;
    'status'?: WTEmployeeAlertStatus;
    static discriminator: string | undefined;
    static attributeTypeMap: Array<{
        name: string;
        baseName: string;
        type: string;
    }>;
    static getAttributeTypeMap(): any;
}
