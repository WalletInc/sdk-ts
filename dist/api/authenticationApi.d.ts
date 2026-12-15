/// <reference types="node" />
import http from 'http';
import { Employee } from '../model/employee';
import { LoginStatus200Response } from '../model/loginStatus200Response';
import { WTAuthenticationLoginRequest } from '../model/wTAuthenticationLoginRequest';
import { WTAuthenticationLoginResponse } from '../model/wTAuthenticationLoginResponse';
import { WTAuthenticationLoginSecondFactorRequest } from '../model/wTAuthenticationLoginSecondFactorRequest';
import { WTAuthenticationRegister } from '../model/wTAuthenticationRegister';
import { WTTwoFactorCode } from '../model/wTTwoFactorCode';
import { WTTwoFactorDisable } from '../model/wTTwoFactorDisable';
import { WTTwoFactorRecoveryCodes } from '../model/wTTwoFactorRecoveryCodes';
import { WTTwoFactorSetup } from '../model/wTTwoFactorSetup';
import { WTTwoFactorSetupRequest } from '../model/wTTwoFactorSetupRequest';
import { WTTwoFactorStatus } from '../model/wTTwoFactorStatus';
import { Authentication, Interceptor } from '../model/models';
import { ApiKeyAuth } from '../model/models';
export declare enum AuthenticationApiApiKeys {
    api_key = 0,
    api_token = 1
}
export declare class AuthenticationApi {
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
    setApiKey(key: AuthenticationApiApiKeys, value: string): void;
    addInterceptor(interceptor: Interceptor): void;
    login(wTAuthenticationLoginRequest: WTAuthenticationLoginRequest, options?: {
        headers: {
            [name: string]: string;
        };
    }): Promise<{
        response: http.IncomingMessage;
        body: WTAuthenticationLoginResponse;
    }>;
    loginSecondFactor(wTAuthenticationLoginSecondFactorRequest: WTAuthenticationLoginSecondFactorRequest, options?: {
        headers: {
            [name: string]: string;
        };
    }): Promise<{
        response: http.IncomingMessage;
        body: any;
    }>;
    loginStatus(token: string, options?: {
        headers: {
            [name: string]: string;
        };
    }): Promise<{
        response: http.IncomingMessage;
        body: LoginStatus200Response;
    }>;
    register(wTAuthenticationRegister: WTAuthenticationRegister, options?: {
        headers: {
            [name: string]: string;
        };
    }): Promise<{
        response: http.IncomingMessage;
        body: Employee;
    }>;
    twoFactorConfirm(wTTwoFactorCode: WTTwoFactorCode, options?: {
        headers: {
            [name: string]: string;
        };
    }): Promise<{
        response: http.IncomingMessage;
        body: WTTwoFactorRecoveryCodes;
    }>;
    twoFactorDisable(wTTwoFactorDisable: WTTwoFactorDisable, options?: {
        headers: {
            [name: string]: string;
        };
    }): Promise<{
        response: http.IncomingMessage;
        body?: any;
    }>;
    twoFactorReplaceRecoveryCodes(wTTwoFactorCode: WTTwoFactorCode, options?: {
        headers: {
            [name: string]: string;
        };
    }): Promise<{
        response: http.IncomingMessage;
        body: WTTwoFactorRecoveryCodes;
    }>;
    twoFactorSetup(wTTwoFactorSetupRequest?: WTTwoFactorSetupRequest, options?: {
        headers: {
            [name: string]: string;
        };
    }): Promise<{
        response: http.IncomingMessage;
        body: WTTwoFactorSetup;
    }>;
    twoFactorStatus(options?: {
        headers: {
            [name: string]: string;
        };
    }): Promise<{
        response: http.IncomingMessage;
        body: WTTwoFactorStatus;
    }>;
}
