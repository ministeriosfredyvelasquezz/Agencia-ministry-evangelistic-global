import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { registroSchema } from "./registro";
import { registrar } from "./registro.server";

export const registrarCuenta = createServerFn({ method: "POST" })
  .inputValidator((d) =>
    z.object({ datos: registroSchema, origen: z.string().url().max(200) }).parse(d),
  )
  .handler(async ({ data }) => registrar(data.datos, data.origen));
