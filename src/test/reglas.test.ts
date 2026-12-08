import { describe, expect, it } from "vitest";

import { codigoValido } from "@/lib/registro.server";
import {
  aulaDesbloqueada,
  esMateriaItem,
  ordenMateria,
  pesos,
  rutaInicio,
  seccionesPara,
} from "@/lib/reglas";

describe("paneles por rol", () => {
  it("el miembro ve las 9 secciones con Consejería y sin Reportes", () => {
    const s = seccionesPara("miembro");
    expect(s).toHaveLength(9);
    expect(s).toContain("Consejería");
    expect(s).not.toContain("Reportes");
  });

  it("el consejero no ve Consejería y sí Reportes", () => {
    const s = seccionesPara("consejero");
    expect(s).not.toContain("Consejería");
    expect(s).toContain("Reportes");
  });

  it("cada rol entra a su propio panel", () => {
    expect(rutaInicio("admin")).toBe("/admin");
    expect(rutaInicio("consejero")).toBe("/panel");
    expect(rutaInicio("miembro")).toBe("/panel");
  });
});

describe("código de organización", () => {
  it("solo acepta administradores con el código correcto", () => {
    expect(codigoValido("admin", "MEG2025", "MEG2025")).toBe(true);
    expect(codigoValido("admin", "otro", "MEG2025")).toBe(false);
    expect(codigoValido("admin", "", undefined)).toBe(false);
    expect(codigoValido("miembro", "", "MEG2025")).toBe(true);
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
