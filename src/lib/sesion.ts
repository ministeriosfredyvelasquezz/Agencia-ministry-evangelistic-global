import { queryOptions } from "@tanstack/react-query";

import { perfilPorCorreo, type Usuario } from "./datos";
import { supabase } from "./supabase";

/** The signed-in person's row in `usuarios` (matched by email), or null when nobody is signed in. */
export const sesionQuery = queryOptions({
  queryKey: ["sesion"],
  queryFn: async (): Promise<Usuario | null> => {
    const { data } = await supabase().auth.getUser();
    const correo = data.user?.email;
    return correo ? perfilPorCorreo(correo) : null;
  },
  staleTime: 60_000,
});
