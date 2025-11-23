import { poolPromise } from "../db.js";

export async function executeSP(name, inputs = []) {

  const pool = await poolPromise;
  const req = pool.request();

  for (const inp of inputs) {
    req.input(inp.name, inp.type || undefined, inp.value);
  }

  const result = await req.execute(name);

  return result;

}
