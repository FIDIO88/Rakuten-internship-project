export interface HstsOptions {
  /** Max-Age in seconds */
  maxAge?: number;
  /** Include subdomains */
  includeSubDomains?: boolean;
  /** Preload directive */
  preload?: boolean;
}

export interface FrameguardOptions {
  /** DENY, SAMEORIGIN, or ALLOW-FROM origin */
  action?: "deny" | "sameorigin" | "allow-from";
}

export interface ReferrerPolicyOptions {
  policy:
    | "no-referrer"
    | "no-referrer-when-downgrade"
    | "origin"
    | "origin-when-cross-origin"
    | "same-origin"
    | "strict-origin"
    | "strict-origin-when-cross-origin"
    | "unsafe-url";
}

export interface ExpectCtOptions {
  /** Max-Age in seconds */
  maxAge?: number;
  /** Enforce or report-only */
  enforce?: boolean;
  /** URL to send reports to */
  reportUri?: string;
}

export type PermittedCrossDomainPolicies =
  | "none"
  | "master-only"
  | "by-content-type"
  | "all"
  | "by-ftp-filename";

export interface CspOptions {
  /** Map of directive names to values */
  directives: Record<string, string | string[]>;
  /** If true, uses Content-Security-Policy-Report-Only */
  reportOnly?: boolean;
}

// Main options interface
export interface SecurityHeadersOptions {
  hidePoweredBy?: boolean;
  dnsPrefetchControl?: boolean | { allow: boolean };
  frameguard?: boolean | FrameguardOptions;
  hsts?: boolean | HstsOptions;
  ieNoOpen?: boolean;
  noSniff?: boolean;
  xssFilter?: boolean;
  referrerPolicy?: boolean | ReferrerPolicyOptions;
  expectCt?: boolean | ExpectCtOptions;
  permittedCrossDomainPolicies?: boolean | PermittedCrossDomainPolicies;
  contentSecurityPolicy?: CspOptions;
}

// Default settings matching express-helmet defaults
const defaultOptions: SecurityHeadersOptions = {
  hidePoweredBy: true,
  dnsPrefetchControl: { allow: false },
  frameguard: { action: "deny" },
  hsts: { maxAge: 15552000, includeSubDomains: true, preload: false },
  ieNoOpen: true,
  noSniff: true,
  xssFilter: true,
  referrerPolicy: { policy: "no-referrer" },
  expectCt: { maxAge: 0, enforce: false },
  permittedCrossDomainPolicies: "none",
  contentSecurityPolicy: undefined,
};

// Helpers for setting/removing headers
function setHeader(headers: Headers, name: string, value: string): void {
  headers.set(name, value);
}

function removeHeader(headers: Headers, name: string): void {
  headers.delete(name);
}

/**
 * Applies security headers to the given Headers object.
 * @param headers Default Headers instance (e.g., Next.js Response.headers)
 * @param options Customization of which headers to apply
 */
export function applySecureHeaders(
  headers: Headers,
  options: SecurityHeadersOptions = {}
): void {
  const opts: SecurityHeadersOptions = { ...defaultOptions, ...options };

  // Hide X-Powered-By
  if (opts.hidePoweredBy) {
    removeHeader(headers, "X-Powered-By");
  }

  // DNS Prefetch Control
  if (opts.dnsPrefetchControl) {
    const allow =
      typeof opts.dnsPrefetchControl === "object"
        ? opts.dnsPrefetchControl.allow
        : false;
    setHeader(headers, "X-DNS-Prefetch-Control", allow ? "on" : "off");
  }

  // Frameguard
  if (opts.frameguard) {
    const action =
      typeof opts.frameguard === "object"
        ? opts.frameguard.action || "deny"
        : "deny";
    setHeader(headers, "X-Frame-Options", action.toUpperCase());
  }

  // HSTS
  if (opts.hsts) {
    const cfg =
      typeof opts.hsts === "object"
        ? opts.hsts
        : (defaultOptions.hsts as HstsOptions);
    let value = `max-age=${cfg.maxAge}`;
    if (cfg.includeSubDomains) value += `; includeSubDomains`;
    if (cfg.preload) value += `; preload`;
    setHeader(headers, "Strict-Transport-Security", value);
  }

  // IE No Open
  if (opts.ieNoOpen) {
    setHeader(headers, "X-Download-Options", "noopen");
  }

  // No Sniff
  if (opts.noSniff) {
    setHeader(headers, "X-Content-Type-Options", "nosniff");
  }

  // XSS Filter
  if (opts.xssFilter) {
    setHeader(headers, "X-XSS-Protection", "1; mode=block");
  }

  // Referrer Policy
  if (opts.referrerPolicy) {
    const policy =
      typeof opts.referrerPolicy === "object"
        ? opts.referrerPolicy.policy
        : (defaultOptions.referrerPolicy as ReferrerPolicyOptions).policy;
    setHeader(headers, "Referrer-Policy", policy);
  }

  // Expect-CT
  if (opts.expectCt) {
    const cfg =
      typeof opts.expectCt === "object"
        ? opts.expectCt
        : (defaultOptions.expectCt as ExpectCtOptions);
    let ctValue = `max-age=${cfg.maxAge}`;
    if (cfg.enforce) ctValue += `, enforce`;
    if (cfg.reportUri) ctValue += `, report-uri="${cfg.reportUri}"`;
    setHeader(headers, "Expect-CT", ctValue);
  }

  // Permitted Cross-Domain Policies
  if (opts.permittedCrossDomainPolicies) {
    const policy =
      typeof opts.permittedCrossDomainPolicies === "string"
        ? opts.permittedCrossDomainPolicies
        : (defaultOptions.permittedCrossDomainPolicies as PermittedCrossDomainPolicies);
    setHeader(headers, "X-Permitted-Cross-Domain-Policies", policy);
  }

  // Content Security Policy
  if (opts.contentSecurityPolicy) {
    const { directives, reportOnly } = opts.contentSecurityPolicy;
    const headerName = reportOnly
      ? "Content-Security-Policy-Report-Only"
      : "Content-Security-Policy";
    const value = Object.entries(directives)
      .map(([k, v]) => (Array.isArray(v) ? `${k} ${v.join(" ")}` : `${k} ${v}`))
      .join("; ");
    setHeader(headers, headerName, value);
  }
}

