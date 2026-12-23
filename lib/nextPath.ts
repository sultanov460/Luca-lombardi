/** Where to go after signing in: only paths inside this site are accepted. */
export function nextPath(): string {
  const next = new URLSearchParams(window.location.search).get("next") ?? "";
  return /^\/(?![/\\])/.test(next) ? next : "/";
}
