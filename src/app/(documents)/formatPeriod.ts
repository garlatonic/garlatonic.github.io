export function formatPeriod(period: string) {
  return period.replace(/\s+[-–—]\s+/, ' ~ ').replace('Present', '재직중');
}
