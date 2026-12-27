import { EmployeeChromeTheme } from './employeeChromeTheme';
import { EmployeeScheduleStartDay } from './employeeScheduleStartDay';
import { EmployeeScheduleStartHour } from './employeeScheduleStartHour';
import { EmployeeScheduleStartMeridiem } from './employeeScheduleStartMeridiem';
import { EmployeeScheduleStartMinute } from './employeeScheduleStartMinute';
export declare class WTEmployee extends null<String, any> {
    'firstName': any | null;
    'lastName': any | null;
    'email': any | null;
    'phoneNumber': any | null;
    'isPublicRepresentative': any | null;
    'walletSequenceNumber': any | null;
    'employeeID': any | null;
    'jobTitle': any | null;
    'department': any | null;
    'scheduleStartDay'?: EmployeeScheduleStartDay;
    'scheduleStartHour'?: EmployeeScheduleStartHour;
    'scheduleStartMinute'?: EmployeeScheduleStartMinute;
    'scheduleStartMeridiem'?: EmployeeScheduleStartMeridiem;
    'scheduleEndDay'?: EmployeeScheduleStartDay;
    'scheduleEndHour'?: EmployeeScheduleStartHour;
    'scheduleEndMinute'?: EmployeeScheduleStartMinute;
    'scheduleEndMeridiem'?: EmployeeScheduleStartMeridiem;
    'id': string;
    'createdAt': any | null;
    'updatedAt': any | null;
    'username': any | null;
    'emailVerified': any | null;
    'profilePictureURL': any | null;
    'merchantID': string;
    'sessionToken': any | null;
    'failedLoginAttempts'?: any | null;
    'lastLoginDate'?: any | null;
    'cfuvid'?: any | null;
    'schedule'?: {
        [key: string]: any;
    };
    'isEmailNotificationDisabled'?: any | null;
    'chromeTheme'?: EmployeeChromeTheme;
    'isPageTipsDisabled'?: any | null;
    static discriminator: string | undefined;
    static attributeTypeMap: Array<{
        name: string;
        baseName: string;
        type: string;
    }>;
    static getAttributeTypeMap(): any;
}
