export function hasCorsVuln(allowOrigin, allowCredentials) {
  return (allowOrigin === '*' || allowOrigin === 'null') && String(allowCredentials) === 'true';
}
