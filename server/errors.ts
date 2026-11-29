// ============================================================
// server/errors.ts
// Typed domain error hierarchy and CWE-209 safe error sanitizer
// ============================================================

export type OpenAirErrorCode =
  | 'UNKNOWN_CITY'
  | 'UPSTREAM_UNREACHABLE'
  | 'EMPTY_READING'
  | 'INTERNAL_ERROR';

export interface PublicErrorPayload {
  readonly ok: false;
  readonly code: OpenAirErrorCode;
  readonly error: string;
}

/** Base typed error separating safe public messages from internal details. */
export class OpenAirError extends Error {
  readonly code: OpenAirErrorCode;
  readonly statusCode: number;

  constructor(code: OpenAirErrorCode, message: string, statusCode = 500) {
    super(message);
    this.name = new.target.name;
    this.code = code;
    this.statusCode = statusCode;
  }
}

/** Raised when a requested city is outside the 48-city server registry. */
export class UnknownCityError extends OpenAirError {
  constructor() {
    super('UNKNOWN_CITY', 'Please select one of the 48 supported Indian cities.', 400);
  }
}

/** Raised when the upstream Open-Meteo feed fails or returns invalid data. */
export class UpstreamUnreachableError extends OpenAirError {
  constructor(message = 'Unable to reach the air quality feed right now. Showing local zone telemetry.') {
    super('UPSTREAM_UNREACHABLE', message, 502);
  }
}

/** Converts any thrown error into a sanitized public JSON payload without leaking paths. */
export function toPublicError(err: unknown): { status: number; body: PublicErrorPayload } {
  if (err instanceof OpenAirError) {
    return {
      status: err.statusCode,
      body: { ok: false, code: err.code, error: err.message },
    };
  }
  return {
    status: 500,
    body: { ok: false, code: 'INTERNAL_ERROR', error: 'Internal Server Error' },
  };
}
