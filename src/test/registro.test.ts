import { describe, expect, it } from "vitest";

import { registroSchema } from "@/lib/registro";

const base = {
  nombre: "Ana",
  apellido: "Rojas",
  correo: "ana@example.com",
  telefono: "3001234567",
  vocacion: "",
  contrasena: "secreta123",
  codigoOrganizacion: "",
};

describe("registro", () => {
  it("exige el código de organización al registrarse como administrador", () => {
    const r = registroSchema.safeParse({ ...base, rol: "admin" });
    expect(r.success).toBe(false);
    expect(r.error?.issues[0]?.path).toEqual(["codigoOrganizacion"]);
  });

  it("no pide código a un miembro", () => {
    expect(registroSchema.safeParse({ ...base, rol: "miembro" }).success).toBe(true);
  });
});
