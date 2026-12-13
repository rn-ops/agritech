export function getHealthStatus() {
  return {
    status: "ok",
    service: "agritech-api",
    timestamp: new Date().toISOString(),
  };
}
