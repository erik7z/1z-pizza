export { COOKIE_NAME, ONE_YEAR_MS } from "@shared/const";

const AUTH_URL = "https://auth.1z.rocks";
export const API_URL = "https://api.1z.rocks/graphql";

export const getLoginUrl = () =>
  `${AUTH_URL}?return=${encodeURIComponent(window.location.href)}`;

export const TOKEN_KEY = "1z_token";
