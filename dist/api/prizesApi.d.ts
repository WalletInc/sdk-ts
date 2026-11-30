/// <reference types="node" />
import http from 'http';
import { WTAdvertisementCredit } from '../model/wTAdvertisementCredit';
import { WTAdvertisementCreditCreateParams } from '../model/wTAdvertisementCreditCreateParams';
import { WTAdvertisementCreditScan } from '../model/wTAdvertisementCreditScan';
import { WTAdvertisementCreditUpdateParams } from '../model/wTAdvertisementCreditUpdateParams';
import { WTPrizeItemRules } from '../model/wTPrizeItemRules';
import { WTPrizePromotion } from '../model/wTPrizePromotion';
import { WTPrizePromotionCreateParams } from '../model/wTPrizePromotionCreateParams';
import { WTPrizePromotionUpdateParams } from '../model/wTPrizePromotionUpdateParams';
import { Authentication, Interceptor } from '../model/models';
import { ApiKeyAuth } from '../model/models';
export declare enum PrizesApiApiKeys {
    api_key = 0,
    api_token = 1
}
export declare class PrizesApi {
    protected _basePath: string;
    protected _defaultHeaders: any;
    protected _useQuerystring: boolean;
    protected authentications: {
        default: Authentication;
        api_key: ApiKeyAuth;
        api_token: ApiKeyAuth;
    };
    protected interceptors: Interceptor[];
    constructor(basePath?: string);
    set useQuerystring(value: boolean);
    set basePath(basePath: string);
    set defaultHeaders(defaultHeaders: any);
    get defaultHeaders(): any;
    get basePath(): string;
    setDefaultAuthentication(auth: Authentication): void;
    setApiKey(key: PrizesApiApiKeys, value: string): void;
    addInterceptor(interceptor: Interceptor): void;
    archiveAdvertisementCredit(id: string, options?: {
        headers: {
            [name: string]: string;
        };
    }): Promise<{
        response: http.IncomingMessage;
        body: WTAdvertisementCredit;
    }>;
    createAdvertisementCredit(wTAdvertisementCreditCreateParams: WTAdvertisementCreditCreateParams, options?: {
        headers: {
            [name: string]: string;
        };
    }): Promise<{
        response: http.IncomingMessage;
        body: WTAdvertisementCredit;
    }>;
    createPrizePromotion(wTPrizePromotionCreateParams: WTPrizePromotionCreateParams, options?: {
        headers: {
            [name: string]: string;
        };
    }): Promise<{
        response: http.IncomingMessage;
        body: WTPrizePromotion;
    }>;
    fetchAdvertisementCreditById(id: string, options?: {
        headers: {
            [name: string]: string;
        };
    }): Promise<{
        response: http.IncomingMessage;
        body: WTAdvertisementCredit;
    }>;
    fetchAdvertisementCreditScans(id: string, options?: {
        headers: {
            [name: string]: string;
        };
    }): Promise<{
        response: http.IncomingMessage;
        body: Array<WTAdvertisementCreditScan>;
    }>;
    fetchAllAdvertisementCredits(isArchiveIncluded?: boolean, options?: {
        headers: {
            [name: string]: string;
        };
    }): Promise<{
        response: http.IncomingMessage;
        body: Array<WTAdvertisementCredit>;
    }>;
    fetchPrizeItemRules(options?: {
        headers: {
            [name: string]: string;
        };
    }): Promise<{
        response: http.IncomingMessage;
        body: WTPrizeItemRules;
    }>;
    fetchPrizePromotions(options?: {
        headers: {
            [name: string]: string;
        };
    }): Promise<{
        response: http.IncomingMessage;
        body: Array<WTPrizePromotion>;
    }>;
    restoreAdvertisementCredit(id: string, options?: {
        headers: {
            [name: string]: string;
        };
    }): Promise<{
        response: http.IncomingMessage;
        body: WTAdvertisementCredit;
    }>;
    updateAdvertisementCredit(id: string, wTAdvertisementCreditUpdateParams: WTAdvertisementCreditUpdateParams, options?: {
        headers: {
            [name: string]: string;
        };
    }): Promise<{
        response: http.IncomingMessage;
        body: WTAdvertisementCredit;
    }>;
    updatePrizePromotion(promotionID: string, wTPrizePromotionUpdateParams: WTPrizePromotionUpdateParams, options?: {
        headers: {
            [name: string]: string;
        };
    }): Promise<{
        response: http.IncomingMessage;
        body: WTPrizePromotion;
    }>;
}
