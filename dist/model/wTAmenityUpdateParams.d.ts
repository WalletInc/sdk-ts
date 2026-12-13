import { AmenityAccess } from './amenityAccess';
import { AmenityActionType } from './amenityActionType';
import { AmenityBadge } from './amenityBadge';
import { AmenityHours } from './amenityHours';
export declare class WTAmenityUpdateParams extends null<String, any> {
    'title': any | null;
    'description': any | null;
    'displayedPrice'?: any | null;
    'orderNumber': number;
    'mediaURL'?: string;
    'additionalInfoURL'?: any | null;
    'actionType'?: AmenityActionType;
    'photos'?: any | null;
    'badge'?: AmenityBadge;
    'showFrom'?: any | null;
    'showUntil'?: any | null;
    'hours'?: AmenityHours;
    'location'?: any | null;
    'access'?: AmenityAccess;
    static discriminator: string | undefined;
    static attributeTypeMap: Array<{
        name: string;
        baseName: string;
        type: string;
    }>;
    static getAttributeTypeMap(): any;
}
