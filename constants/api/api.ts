import { Serializable } from 'child_process';

export interface ResponseFormatted {
  url: string;
  status: number;
  headers: Record<string, string>;
  response: ResponseParsed;
  responseFormatted: boolean;
}

export interface ApiResponse<T> {
  statusCode: StatusCode;
  body: T;
}

export enum ResponseFormat {
  BODY = 'body',
  JSON = 'json',
  TEXT = 'text',
}

export enum ResponseMessage {
  NOT_FOUND = 'Not Found',
  INTERNAL_SERVER_ERROR = 'Internal Server Error',
}

export enum HttpMethod {
  GET = 'get',
  POST = 'post',
  PATCH = 'patch',
  PUT = 'put',
  DELETE = 'delete',
}

export enum StatusCode {
  OK = 200,
  NOT_FOUND = 404,
  INTERNAL_SERVER_ERROR = 500,
}

export interface RequestData {
  resource?: string;
  headers?: Record<string, string>;
  params?: TApiParams;
  data?: string | Buffer | Serializable;
  failOnStatusCode?: boolean;
  is4xxRetryable?: boolean;
  apiEndpoint?: string;
  name?: string;
}

export type TApiParams = Record<string, string | number | boolean>;

export type ResponseParsed = Serializable | string | Buffer;
