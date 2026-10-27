import * as db from "../lib/db.js";
import { sendJson, readJsonBody } from "../lib/http-helpers.js";
import { validateStudent } from "../lib/validate.js";

export async function studentsRouter(req, res, url) {
  const [, , id, extra] = url.pathname.split("/").filter(Boolean);

  const { method } = req;

  if (extra) return sendJson(res, 404, { error: "Route not found" });

  // read all

  if (method === "GET" && !id) {
    const course = url.searchParams.get("course");
    const students = await db.findAll();

    return sendJson(
      res,
      200,
      course ? students.filter((s) => s.course === course) : students,
    );
  }

  if (method === "GET" && id) {
    const student = await db.findById(id);

    if (!student) return sendJson(res, 404, { error: "Student not found" });
    return sendJson(res, 200, student);
  }

  if (method === "POST" && !id) {
    const { errors, clean } = validateStudent(await readJsonBody(req));

    if (errors.length) return sendJson(res, 400, { errors });

    const student = await db.create(clean);

    return sendJson(res, 201, student);
  }

  if (method === `DELETE` && id) {
    const removed = await db.remove(id);

    if (!removed) return sendJson(res, 404, { error: "Student not found" });

    res.writeHead(204);
    return res.end();
  }

  if ((method === "PUT" || method === `PATCH`) && id) {
    const { errors, clean } = validateStudent(
      await readJsonBody(req),
      (partial = method === "PATCH"),
    );

    if (errors.length) return sendJson(res, 400, { errors });

    const student = await db.update(id, clean);

    if (!student) return sendJson(res, 404, { error: "Student not found" });

    return sendJson(res, 200, student);
  }

  sendJson(res, 405, { error: `${method} is not allowed on ${url.pathname}` });
}
