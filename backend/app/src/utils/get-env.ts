export const isDev = (): boolean => {
  return process.env.NODE_ENV === "development";
};

export const isProd = (): boolean => {
  return process.env.NODE_ENV === "production";
};

export const getJwtSecret = (): string => {
  const haveJwtSecret = process.env.JWT_SECRET_KEY !== undefined;
  if (isProd() && !haveJwtSecret) {
    throw new Error("JWT_SECRET_KEY is not defined in production");
  }
  return haveJwtSecret
    ? process.env.JWT_SECRET_KEY!
    : "VyBhKuqOaaB9O3tB1yi7K+ac4bGjwuw041lsnPkt99xL7CQ+IlZj/kkeV4bmRkwJczmgLWh2pisarjbUADYwqdUPKaA3TOdWq9HRO9sGXQWbLFCrF0s0BTIiBTj+c8cHNAkr5NnahMsxWh7yPd+bnZi9xVw4+2+mtUdiJYCIXRMfhknZcdDJPHVqmYCPrLWORjVivRBQxzf3qzYZrhZlxy0cSEQIDH0opBytBs4QEoHV2T7MwqecAtO0D1UNL+C9rXVcJS+9wBh41fAufpgPtW9xEzn+En8CyzPXgSTfv//ybfdbgo4MIQnD3w7mCT0jDi1f4i2eu7sdnx5oOwyhVw==";
};

export const getRakutenAppIds = (): string[] => {
  const envIds =
    process.env.RAKUTEN_APP_IDS || process.env.RAKUTEN_APP_ID || "";
  const appIds = envIds
    .split(",")
    .map((id) => id.trim())
    .filter((id) => id.length > 0);

  if (appIds.length === 0) {
    throw new Error(
      "RAKUTEN_APP_IDS or RAKUTEN_APP_ID environment variable is required",
    );
  }

  return appIds;
};

export const validateRakutenConfig = (): void => {
  const appIds = getRakutenAppIds();
  console.log(`Rakuten configuration: ${appIds.length} App ID(s) loaded`);

  if (isProd() && appIds.length < 2) {
    console.warn(
      "Warning: Using only one Rakuten App ID in production. Consider using multiple IDs to avoid rate limits.",
    );
  }
};
