import worker from "../index.js";

export function onRequest({ request, env, waitUntil }) {
  return worker.fetch(request, { ...env, waitUntil, API_VERSION: "2.3", FAN_OUT: true });
}
