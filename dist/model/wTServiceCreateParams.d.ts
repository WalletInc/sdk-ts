import { AmenityActionType } from './amenityActionType';
import { AmenityBadge } from './amenityBadge';
import { ProductTaxBehavior } from './productTaxBehavior';
import { WTAgeRestriction } from './wTAgeRestriction';
export declare class WTServiceCreateParams extends null<String, any> {
    'ageRestriction'?: WTAgeRestriction;
    'idCheckOnHandoff'?: boolean;
    'isSoldOut'?: boolean;
    'soldOutUntil'?: Date;
    'fulfillmentModes'?: any | null;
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
    'durationMinutes'?: any | null;
    'isPriceFrom'?: boolean;
    'priceAmount'?: number;
    'currency'?: any | null;
    'isBuyable'?: boolean;
    'taxBehavior'?: ProductTaxBehavior;
    static discriminator: string | undefined;
    static attributeTypeMap: Array<{
        name: string;
        baseName: string;
        type: string;
    }>;
    static getAttributeTypeMap(): any;
}
