/**
 * Normalizes a phone number ensuring Kuwait (+965) country code is preserved.
 */
export function normalizeKuwaitDigits(rawPhone: string): string {
  const digits = rawPhone.replace(/\D/g, '');
  if (!digits) return '96555449634';
  if (digits.startsWith('00965')) return digits.slice(2);
  if (digits.startsWith('965')) return digits;
  if (digits.length === 8) return `965${digits}`;
  return digits;
}

export function buildTelHref(rawPhone: string): string {
  const digits = normalizeKuwaitDigits(rawPhone);
  return `tel:+${digits}`;
}

export function buildWhatsAppHref(rawPhone: string, prefillMessage?: string): string {
  const digits = normalizeKuwaitDigits(rawPhone);
  const base = `https://wa.me/${digits}`;
  if (prefillMessage && prefillMessage.trim()) {
    return `${base}?text=${encodeURIComponent(prefillMessage.trim())}`;
  }
  return base;
}

export function buildGoogleMapsViewUrl(mapsUrl: string): string {
  const trimmed = (mapsUrl || '').trim();
  return trimmed || 'https://maps.app.goo.gl/RvcWAemHZF6g5rkA7';
}

export function buildGoogleMapsDirectionsUrl(mapsUrl: string): string {
  const trimmed = (mapsUrl || '').trim();
  if (!trimmed) {
    return 'https://maps.app.goo.gl/RvcWAemHZF6g5rkA7';
  }
  // Short maps.app.goo.gl links open Google Maps directly where Directions is one tap,
  // while full google.com/maps links can open directly or use dir action.
  if (trimmed.includes('maps.app.goo.gl') || trimmed.includes('goo.gl/maps')) {
    return trimmed;
  }
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(trimmed)}`;
}

export function buildShareWhatsAppUrl(publicUrl: string, businessName: string): string {
  const text = `${businessName}\n${publicUrl}`;
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}
