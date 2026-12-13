import { AmenityActionType } from './amenityActionType';
import { AmenityBadge } from './amenityBadge';
import { AmenityHours } from './amenityHours';
import { GamingAgeLimit } from './gamingAgeLimit';
export declare class WTGamingCreateParams extends null<String, any> {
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
    'ageLimit'?: GamingAgeLimit;
    'gameType'?: any | null;
    'minBetCents'?: any | null;
    'maxBetCents'?: any | null;
    'location'?: any | null;
    static discriminator: string | undefined;
    static attributeTypeMap: Array<{
        name: string;
        baseName: string;
        type: string;
    }>;
    static getAttributeTypeMap(): any;
}
