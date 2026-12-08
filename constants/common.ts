export enum DateFormat {
  MMMM_yyyy = 'MMMM yyyy',
  dd_MM_yyyy = 'dd/MM/yyyy',
  yyyyMMdd_HHmmss = 'yyyyMMdd_HHmmss',
  yyyy_MM_dd = 'yyyy-MM-dd',
  HH_mm = 'HH:mm',
}

export enum ContentType {
  APPLICATION_JSON = 'application/json',
  APPLICATION_PROBLEM_JSON = 'application/problem+json',
  APPLICATION_PDF = 'application/pdf',
  APPLICATION_XML = 'application/xml',
  APPLICATION_ZIP = 'application/zip',

  TEXT_CSS = 'text/css',
  TEXT_CSV = 'text/csv',
  TEXT_HTML = 'text/html',
  TEXT_PLAIN = 'text/plain',
  TEXT_TAB_SEPARATED_VALUES = 'text/tab-separated-values',
  TEXT_URI_LIST = 'text/uri-list',

  IMAGE_JPEG = 'image/jpeg',
  IMAGE_PNG = 'image/png',
  IMAGE_WILDCARD = 'image/*',
  IMAGE_HEIC = 'image/heic',
  IMAGE_SVG_XML = 'image/svg+xml',

  VIDEO_MP4 = 'video/mp4',
  VIDEO_WEBM = 'video/webm',
}

export interface IFailOnStatusCode {
  failOnStatusCode?: boolean;
}
