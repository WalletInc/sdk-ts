export declare class WTMemberUpdateParams extends null<String, any> {
    'memberID': any | null;
    'firstName'?: any | null;
    'lastName'?: any | null;
    'membershipTierID': string;
    'mobileNumber': any | null;
    'email': any | null;
    'birthday': any | null;
    'pointsAccrued'?: any | null;
    static discriminator: string | undefined;
    static attributeTypeMap: Array<{
        name: string;
        baseName: string;
        type: string;
    }>;
    static getAttributeTypeMap(): any;
}
