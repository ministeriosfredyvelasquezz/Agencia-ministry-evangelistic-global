import { describe, expect, it } from "vitest";

import { codigoValido } from "@/lib/registro.server";
import {
  asuntoDe,
  aulaDesbloqueada,
  esMateriaItem,
  esPeticionOracion,
  ordenMateria,
  pesos,
  puedeEntrar,
  rutaInicio,
} from "@/lib/reglas";

describe("paneles por rol", () => {
  it("cada rol entra a su propio panel", () => {
    expect(rutaInicio("admin")).toBe("/admin-gestion");
    expect(rutaInicio("consejero")).toBe("/reportes-consejero");
    expect(rutaInicio("miembro")).toBe("/panel-miembro");
  });

  it("solo el administrador entra a la gestión", () => {
    expect(puedeEntrar("admin", "/admin-gestion")).toBe(true);
    expect(puedeEntrar("consejero", "/admin-gestion")).toBe(false);
    expect(puedeEntrar("miembro", "/admin-gestion")).toBe(false);
  });

  it("los reportes son para consejeros y administradores", () => {
    expect(puedeEntrar("consejero", "/reportes-consejero")).toBe(true);
    expect(puedeEntrar("admin", "/reportes-consejero")).toBe(true);
    expect(puedeEntrar("miembro", "/reportes-consejero")).toBe(false);
  });
});

describe("solicitudes", () => {
  it("las peticiones de oración se reconocen por su asunto", () => {
    expect(esPeticionOracion(asuntoDe("peticion", "Familia"))).toBe(true);
    expect(esPeticionOracion(asuntoDe("pqrs", ""))).toBe(false);
  });
});

describe("código de organización", () => {
  it("solo acepta administradores con el código correcto", () => {
    expect(codigoValido("admin", "CLAVE", "CLAVE")).toBe(true);
    expect(codigoValido("admin", "otro", "CLAVE")).toBe(false);
    expect(codigoValido("admin", "", undefined)).toBe(false);
    expect(codigoValido("miembro", "", "CLAVE")).toBe(true);
  });
});

describe("ITEM y Aula Virtual", () => {
  it("reconoce las materias de ITEM por su categoría", () => {
    expect(esMateriaItem("PCI - ITEM - Nivel 1: Teología Básica")).toBe(true);
    expect(esMateriaItem("PCI - ECE")).toBe(false);
  });

  it("ordena las materias por su número", () => {
    const n = ["10. Bibliología", "2. Teología Propia", "9. Geografía Bíblica"];
    expect([...n].sort((a, b) => ordenMateria(a) - ordenMateria(b))).toEqual([
      "2. Teología Propia",
      "9. Geografía Bíblica",
      "10. Bibliología",
    ]);
  });

  it("muestra el precio en pesos colombianos", () => {
    expect(pesos(120000)).toBe("$120.000 COP");
  });

  it("abre el Aula Virtual solo con el pago confirmado y para su dueño", () => {
    expect(aulaDesbloqueada({ usuario_id: "a", estado_pago: "pago" }, "a")).toBe(true);
    expect(aulaDesbloqueada({ usuario_id: "a", estado_pago: "pendiente" }, "a")).toBe(false);
    expect(aulaDesbloqueada({ usuario_id: "b", estado_pago: "pago" }, "a")).toBe(false);
    expect(aulaDesbloqueada(null, "a")).toBe(false);
  });
});
