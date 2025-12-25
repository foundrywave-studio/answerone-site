export const CANONICAL_DOMAIN = 'https://answerone.net';

export function getCanonicalUrl(pathname: string = '/'): string {
  // Ensure pathname starts with /
  if (!pathname.startsWith('/')) {
    pathname = '/' + pathname;
  }
  
  // Remove trailing slashes except for root
  if (pathname !== '/' && pathname.endsWith('/')) {
    pathname = pathname.slice(0, -1);
  }
  
  return `${CANONICAL_DOMAIN}${pathname}`;
}
