/// <reference types="node" />
import http from 'http';
import { WTPointsAwardParams } from '../model/wTPointsAwardParams';
import { WTPointsAwardResult } from '../model/wTPointsAwardResult';
import { WTPointsAwardUndoResult } from '../model/wTPointsAwardUndoResult';
import { WTWalletItemRedemption } from '../model/wTWalletItemRedemption';
import { Authentication, Interceptor } from '../model/models';
import { ApiKeyAuth } from '../model/models';
export declare enum WalletWebTerminalApiApiKeys {
    api_key = 0,
    api_token = 1
}
export declare class WalletWebTerminalApi {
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
    setApiKey(key: WalletWebTerminalApiApiKeys, value: string): void;
    addInterceptor(interceptor: Interceptor): void;
    awardPointsFromWebTerminal(memberID: string, wTPointsAwardParams: WTPointsAwardParams, options?: {
        headers: {
            [name: string]: string;
        };
    }): Promise<{
        response: http.IncomingMessage;
        body: WTPointsAwardResult;
    }>;
    fetchWalletItemFromWebTerminal(itemID: string, options?: {
        headers: {
            [name: string]: string;
        };
    }): Promise<{
        response: http.IncomingMessage;
        body: any;
    }>;
    redeemWalletItemFromWebTerminal(itemID: string, wTWalletItemRedemption: WTWalletItemRedemption, options?: {
        headers: {
            [name: string]: string;
        };
    }): Promise<{
        response: http.IncomingMessage;
        body: any;
    }>;
    refundWalletItemFromWebTerminal(ledgerEntryID: string, options?: {
        headers: {
            [name: string]: string;
        };
    }): Promise<{
        response: http.IncomingMessage;
        body: any;
    }>;
    undoPointsAwardFromWebTerminal(memberID: string, idempotencyKey: string, options?: {
        headers: {
            [name: string]: string;
        };
    }): Promise<{
        response: http.IncomingMessage;
        body: WTPointsAwardUndoResult;
    }>;
}
