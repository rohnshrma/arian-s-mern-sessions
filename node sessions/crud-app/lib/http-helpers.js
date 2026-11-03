export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

export function sendJson(res, status, data) {
  const body = JSON.stringify(data);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Content-Length": Buffer.byteLength(body),
  });
  res.end(body);
}

export async function readJsonBody(req) {
  let raw = "";
  for await (const chunk of req) {
    raw += chunk;
    if (raw.length > 1_000_000)
      throw new HttpError(413, "Request body is too big");
  }
  if (!raw) return {};

  let data;
  try {
    data = JSON.parse(raw);
  } catch {
    throw new HttpError(400, "Request body is not a valid JSON");
  }

  if (typeof data !== "object" || data === null || Array.isArray(data)) {
    throw new HttpError(400, "Send a JSON object, like {'name' : 'John'}");
  }

  return data;
}
