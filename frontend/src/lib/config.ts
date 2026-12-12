export const getWebsiteApiUrl = (): string => {
  if (process.env.NEXT_PUBLIC_WEBSITE_API_URL) {
    return process.env.NEXT_PUBLIC_WEBSITE_API_URL.replace(/\/$/, "");
  }
  if (typeof window !== "undefined") {
    const { protocol, hostname } = window.location;
    if (hostname.includes("niroshmadushan.site")) {
      return "https://apiweb.niroshmadushan.site";
    }
    return `${protocol}//${hostname}:5005`;
  }
  return "http://localhost:5005";
};

export const getBmsPortalUrl = (): string => {
  if (process.env.NEXT_PUBLIC_BMS_PORTAL_URL) {
    return process.env.NEXT_PUBLIC_BMS_PORTAL_URL.replace(/\/$/, "");
  }
  if (typeof window !== "undefined") {
    const { protocol, hostname } = window.location;
    if (hostname.includes("niroshmadushan.site")) {
      return "https://syncra.niroshmadushan.site";
    }
    return `${protocol}//${hostname}:5002`;
  }
  return "http://localhost:5002";
};

export const getCustomerPortalUrl = (): string => {
  if (process.env.NEXT_PUBLIC_CUSTOMER_PORTAL_URL) {
    return process.env.NEXT_PUBLIC_CUSTOMER_PORTAL_URL.replace(/\/$/, "");
  }
  if (typeof window !== "undefined") {
    const { protocol, hostname } = window.location;
    if (hostname.includes("niroshmadushan.site")) {
      return "https://portal.niroshmadushan.site";
    }
    return `${protocol}//${hostname}:5006`;
  }
  return "http://localhost:5006";
};

