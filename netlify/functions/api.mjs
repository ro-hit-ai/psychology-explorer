// Netlify Function: serves the Node.js API at /api/* in production.
// The routing and logic live in api/core.mjs, shared with the local server.
import { handle } from "../../api/core.mjs";

export default async req => handle(req);

export const config = {
  path: ["/api", "/api/*"]
};
