/// <reference types="node" />
import http from 'http';
import { Member } from '../model/member';
import { WTPointsAwardParams } from '../model/wTPointsAwardParams';
import { WTPointsAwardResult } from '../model/wTPointsAwardResult';
import { WTPointsAwardUndoResult } from '../model/wTPointsAwardUndoResult';
import { WTWalletItemRedemption } from '../model/wTWalletItemRedemption';
import { Authentication, Interceptor } from '../model/models';
import { ApiKeyAuth } from '../model/models';
export declare enum WalletMobileTerminalApiApiKeys {
    api_key = 0,
    api_token = 1
}
export declare class WalletMobileTerminalApi {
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
    setApiKey(key: WalletMobileTerminalApiApiKeys, value: string): void;
    addInterceptor(interceptor: Interceptor): void;
    awardPointsFromMobileTerminal(memberID: string, wTPointsAwardParams: WTPointsAwardParams, options?: {
        headers: {
            [name: string]: string;
        };
    }): Promise<{
        response: http.IncomingMessage;
        body: WTPointsAwardResult;
    }>;
    fetchWalletItemFromMobileTerminal(itemID: string, options?: {
        headers: {
            [name: string]: string;
        };
    }): Promise<{
        response: http.IncomingMessage;
        body: any;
    }>;
    findMemberByID(memberID: string, options?: {
        headers: {
            [name: string]: string;
        };
    }): Promise<{
        response: http.IncomingMessage;
        body: Member;
    }>;
    redeemWalletItemFromMobileTerminal(itemID: string, wTWalletItemRedemption: WTWalletItemRedemption, options?: {
        headers: {
            [name: string]: string;
        };
    }): Promise<{
        response: http.IncomingMessage;
        body: any;
    }>;
    undoPointsAwardFromMobileTerminal(memberID: string, idempotencyKey: string, options?: {
        headers: {
            [name: string]: string;
        };
    }): Promise<{
        response: http.IncomingMessage;
        body: WTPointsAwardUndoResult;
    }>;
}
