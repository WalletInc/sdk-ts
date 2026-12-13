import { AmenityActionType } from './amenityActionType';
import { AmenityBadge } from './amenityBadge';
import { RoomRateRoomSizeUnit } from './roomRateRoomSizeUnit';
export declare class WTRoomRateCreateParams extends null<String, any> {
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
    'sleeps'?: any | null;
    'bedType'?: any | null;
    'roomSize'?: any | null;
    'roomSizeUnit'?: RoomRateRoomSizeUnit;
    'roomAmenities'?: any | null;
    'isPriceFrom'?: boolean;
    static discriminator: string | undefined;
    static attributeTypeMap: Array<{
        name: string;
        baseName: string;
        type: string;
    }>;
    static getAttributeTypeMap(): any;
}
