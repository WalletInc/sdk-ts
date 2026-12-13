import { AmenityActionType } from './amenityActionType';
import { AmenityBadge } from './amenityBadge';
import { AmenityHours } from './amenityHours';
import { AmenityId } from './amenityId';
import { AmenityOpenNow } from './amenityOpenNow';
import { DiningDressCode } from './diningDressCode';
import { GamingAgeLimit } from './gamingAgeLimit';
export declare class Lounge extends null<String, any> {
    'title': any | null;
    'description': any | null;
    'displayedPrice'?: any | null;
    'orderNumber': any | null;
    'mediaURL'?: any | null;
    'additionalInfoURL'?: any | null;
    'actionType'?: AmenityActionType;
    'photos'?: any | null;
    'badge'?: AmenityBadge;
    'showFrom'?: any | null;
    'showUntil'?: any | null;
    'hours'?: AmenityHours;
    'priceLevel'?: any | null;
    'dressCode'?: DiningDressCode;
    'ageLimit'?: GamingAgeLimit;
    'coverChargeCents'?: any | null;
    'id': AmenityId;
    'createdAt': any | null;
    'updatedAt': any | null;
    'isActive': any | null;
    'openNow'?: AmenityOpenNow;
    'merchantID': string;
    static discriminator: string | undefined;
    static attributeTypeMap: Array<{
        name: string;
        baseName: string;
        type: string;
    }>;
    static getAttributeTypeMap(): any;
}
