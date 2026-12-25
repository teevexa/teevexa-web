// teevexa-web runs across three dedicated production hosts:
//  - admin.teevexa.com   - staff only (the Admin Portal)
//  - client.teevexa.com  - clients only (the Client Portal)
//  - teevexa.com / www.teevexa.com - the public marketing site
// Local dev and Vercel previews have none of these - everything lives on one shared
// origin there, so /admin and /client-portal stay reachable, prefixed, for testing.
// Nobody but the team has ever used the old teevexa.com/admin or teevexa.com/client-portal
// URLs, so neither move keeps a compatibility redirect: those paths simply don't exist
// on the production marketing host any more.
const hostname = typeof window !== "undefined" ? window.location.hostname : "";

export const ADMIN_ORIGIN = "https://admin.teevexa.com";
export const CLIENT_ORIGIN = "https://client.teevexa.com";
export const MARKETING_ORIGIN = "https://teevexa.com";

export const isAdminHost = hostname === "admin.teevexa.com";
export const isClientHost = hostname === "client.teevexa.com";
export const isProductionMarketingHost = hostname === "teevexa.com" || hostname === "www.teevexa.com";
export const isProductionDeployment = isAdminHost || isClientHost || isProductionMarketingHost;

/** Host-dependent path: unprefixed on any production host (the subdomain itself already
 * says what it is), prefixed on a shared origin (local dev, Vercel previews) where /admin
 * and /client-portal still need to coexist with everything else on one origin. */
export function hostPath(unprefixed: string, prefixed: string): string {
  return isProductionDeployment ? unprefixed : prefixed;
}

/** Link back out of the Admin Portal or Client Portal to the marketing site - "/" means
 * the portal's own dashboard on its own host, so this points at the real marketing site
 * externally there instead. */
export const marketingSiteHref = isAdminHost || isClientHost ? MARKETING_ORIGIN : "/";

/** Sends a signed-in user to their product's home. In production that can mean leaving the
 * current origin entirely - react-router's navigate() can't do that, so this reaches for a
 * real cross-origin redirect whenever the destination isn't the host already loaded. */
export function goHome(navigate: (path: string) => void, wantsAdminHome: boolean): void {
  if (!isProductionDeployment) {
    navigate(wantsAdminHome ? "/admin" : "/client-portal");
    return;
  }
  if (wantsAdminHome) {
    if (isAdminHost) navigate("/");
    else window.location.replace(`${ADMIN_ORIGIN}/`);
    return;
  }
  if (isClientHost) navigate("/");
  else window.location.replace(`${CLIENT_ORIGIN}/`);
}
