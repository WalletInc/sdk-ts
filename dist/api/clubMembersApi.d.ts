/// <reference types="node" />
import http from 'http';
import { FetchMembersCount200Response } from '../model/fetchMembersCount200Response';
import { MSMemberHistoryPagination } from '../model/mSMemberHistoryPagination';
import { MSMemberRedemptionPagination } from '../model/mSMemberRedemptionPagination';
import { MemberSearch } from '../model/memberSearch';
import { PaginatedWTMembers } from '../model/paginatedWTMembers';
import { PaginationRequestWithIDAndWithoutSortOptions } from '../model/paginationRequestWithIDAndWithoutSortOptions';
import { PaginationRequestWithSortOptions } from '../model/paginationRequestWithSortOptions';
import { WTMember } from '../model/wTMember';
import { WTMemberCreationParams } from '../model/wTMemberCreationParams';
import { WTMemberUpdateParams } from '../model/wTMemberUpdateParams';
import { WTPointsAdjustParams } from '../model/wTPointsAdjustParams';
import { WTPointsAdjustResult } from '../model/wTPointsAdjustResult';
import { WTPointsLedgerPage } from '../model/wTPointsLedgerPage';
import { WTPointsSettings } from '../model/wTPointsSettings';
import { WTPointsSettingsSaveParams } from '../model/wTPointsSettingsSaveParams';
import { Authentication, Interceptor } from '../model/models';
import { ApiKeyAuth } from '../model/models';
export declare enum ClubMembersApiApiKeys {
    api_key = 0,
    api_token = 1
}
export declare class ClubMembersApi {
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
    setApiKey(key: ClubMembersApiApiKeys, value: string): void;
    addInterceptor(interceptor: Interceptor): void;
    adjustMemberPoints(memberID: string, wTPointsAdjustParams: WTPointsAdjustParams, options?: {
        headers: {
            [name: string]: string;
        };
    }): Promise<{
        response: http.IncomingMessage;
        body: WTPointsAdjustResult;
    }>;
    archiveMember(id: string, options?: {
        headers: {
            [name: string]: string;
        };
    }): Promise<{
        response: http.IncomingMessage;
        body: WTMember;
    }>;
    createMember(wTMemberCreationParams: WTMemberCreationParams, options?: {
        headers: {
            [name: string]: string;
        };
    }): Promise<{
        response: http.IncomingMessage;
        body: WTMember;
    }>;
    fetchMemberById(id: string, options?: {
        headers: {
            [name: string]: string;
        };
    }): Promise<{
        response: http.IncomingMessage;
        body: WTMember;
    }>;
    fetchMemberHistoryLog(paginationRequestWithIDAndWithoutSortOptions: PaginationRequestWithIDAndWithoutSortOptions, options?: {
        headers: {
            [name: string]: string;
        };
    }): Promise<{
        response: http.IncomingMessage;
        body: MSMemberHistoryPagination;
    }>;
    fetchMemberPointsLedger(memberID: string, pageNum?: number, pageSize?: number, startDate?: Date, endDate?: Date, options?: {
        headers: {
            [name: string]: string;
        };
    }): Promise<{
        response: http.IncomingMessage;
        body: WTPointsLedgerPage;
    }>;
    fetchMemberRedemptionLog(paginationRequestWithIDAndWithoutSortOptions: PaginationRequestWithIDAndWithoutSortOptions, options?: {
        headers: {
            [name: string]: string;
        };
    }): Promise<{
        response: http.IncomingMessage;
        body: MSMemberRedemptionPagination;
    }>;
    fetchMembersByPage(paginationRequestWithSortOptions: PaginationRequestWithSortOptions, options?: {
        headers: {
            [name: string]: string;
        };
    }): Promise<{
        response: http.IncomingMessage;
        body: Array<WTMember>;
    }>;
    fetchMembersCount(options?: {
        headers: {
            [name: string]: string;
        };
    }): Promise<{
        response: http.IncomingMessage;
        body: FetchMembersCount200Response;
    }>;
    fetchPointsSettings(options?: {
        headers: {
            [name: string]: string;
        };
    }): Promise<{
        response: http.IncomingMessage;
        body: WTPointsSettings;
    }>;
    restoreMember(id: string, options?: {
        headers: {
            [name: string]: string;
        };
    }): Promise<{
        response: http.IncomingMessage;
        body: WTMember;
    }>;
    savePointsSettings(wTPointsSettingsSaveParams: WTPointsSettingsSaveParams, options?: {
        headers: {
            [name: string]: string;
        };
    }): Promise<{
        response: http.IncomingMessage;
        body: WTPointsSettings;
    }>;
    searchMembers(memberSearch: MemberSearch, options?: {
        headers: {
            [name: string]: string;
        };
    }): Promise<{
        response: http.IncomingMessage;
        body: PaginatedWTMembers;
    }>;
    updateMember(id: string, wTMemberUpdateParams: WTMemberUpdateParams, options?: {
        headers: {
            [name: string]: string;
        };
    }): Promise<{
        response: http.IncomingMessage;
        body: WTMember;
    }>;
}
