/// <reference types="node" />
import http from 'http';
import { MSMembershipTierHistoryPagination } from '../model/mSMembershipTierHistoryPagination';
import { MSMembershipTierRedemptionPagination } from '../model/mSMembershipTierRedemptionPagination';
import { PaginationRequestWithIDAndWithoutSortOptions } from '../model/paginationRequestWithIDAndWithoutSortOptions';
import { WTMembershipTier } from '../model/wTMembershipTier';
import { WTMembershipTierCreationParams } from '../model/wTMembershipTierCreationParams';
import { WTMembershipTierUpdateParams } from '../model/wTMembershipTierUpdateParams';
import { WTMembershipTierWithMemberCount } from '../model/wTMembershipTierWithMemberCount';
import { WTTierThresholdApplyResult } from '../model/wTTierThresholdApplyResult';
import { WTTierThresholdParams } from '../model/wTTierThresholdParams';
import { WTTierThresholdPreview } from '../model/wTTierThresholdPreview';
import { WTTierThresholdUndoParams } from '../model/wTTierThresholdUndoParams';
import { WTTierThresholdUndoResult } from '../model/wTTierThresholdUndoResult';
import { WTTierThresholdVersion } from '../model/wTTierThresholdVersion';
import { Authentication, Interceptor } from '../model/models';
import { ApiKeyAuth } from '../model/models';
export declare enum MembershipTiersApiApiKeys {
    api_key = 0,
    api_token = 1
}
export declare class MembershipTiersApi {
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
    setApiKey(key: MembershipTiersApiApiKeys, value: string): void;
    addInterceptor(interceptor: Interceptor): void;
    archiveMembershipTier(id: string, options?: {
        headers: {
            [name: string]: string;
        };
    }): Promise<{
        response: http.IncomingMessage;
        body: WTMembershipTier;
    }>;
    createMembershipTier(wTMembershipTierCreationParams: WTMembershipTierCreationParams, options?: {
        headers: {
            [name: string]: string;
        };
    }): Promise<{
        response: http.IncomingMessage;
        body: WTMembershipTier;
    }>;
    fetchAllMembershipTiers(isArchiveIncluded?: boolean, options?: {
        headers: {
            [name: string]: string;
        };
    }): Promise<{
        response: http.IncomingMessage;
        body: Array<WTMembershipTier>;
    }>;
    fetchAllMembershipTiersWithMemberCount(isArchiveIncluded?: boolean, options?: {
        headers: {
            [name: string]: string;
        };
    }): Promise<{
        response: http.IncomingMessage;
        body: Array<WTMembershipTierWithMemberCount>;
    }>;
    fetchMembershipTierById(id: string, options?: {
        headers: {
            [name: string]: string;
        };
    }): Promise<{
        response: http.IncomingMessage;
        body: WTMembershipTier;
    }>;
    fetchMembershipTierHistoryLog(paginationRequestWithIDAndWithoutSortOptions: PaginationRequestWithIDAndWithoutSortOptions, options?: {
        headers: {
            [name: string]: string;
        };
    }): Promise<{
        response: http.IncomingMessage;
        body: MSMembershipTierHistoryPagination;
    }>;
    fetchMembershipTierRedemptionLog(paginationRequestWithIDAndWithoutSortOptions: PaginationRequestWithIDAndWithoutSortOptions, options?: {
        headers: {
            [name: string]: string;
        };
    }): Promise<{
        response: http.IncomingMessage;
        body: MSMembershipTierRedemptionPagination;
    }>;
    fetchTierThresholdVersions(tierID: string, options?: {
        headers: {
            [name: string]: string;
        };
    }): Promise<{
        response: http.IncomingMessage;
        body: Array<WTTierThresholdVersion>;
    }>;
    previewTierThreshold(tierID: string, wTTierThresholdParams: WTTierThresholdParams, options?: {
        headers: {
            [name: string]: string;
        };
    }): Promise<{
        response: http.IncomingMessage;
        body: WTTierThresholdPreview;
    }>;
    restoreMembershipTier(id: string, options?: {
        headers: {
            [name: string]: string;
        };
    }): Promise<{
        response: http.IncomingMessage;
        body: WTMembershipTier;
    }>;
    saveTierThreshold(tierID: string, wTTierThresholdParams: WTTierThresholdParams, options?: {
        headers: {
            [name: string]: string;
        };
    }): Promise<{
        response: http.IncomingMessage;
        body: WTTierThresholdApplyResult;
    }>;
    undoTierThreshold(versionID: string, wTTierThresholdUndoParams: WTTierThresholdUndoParams, options?: {
        headers: {
            [name: string]: string;
        };
    }): Promise<{
        response: http.IncomingMessage;
        body: WTTierThresholdUndoResult;
    }>;
    updateMembershipTier(id: string, wTMembershipTierUpdateParams: WTMembershipTierUpdateParams, options?: {
        headers: {
            [name: string]: string;
        };
    }): Promise<{
        response: http.IncomingMessage;
        body: WTMembershipTier;
    }>;
}
