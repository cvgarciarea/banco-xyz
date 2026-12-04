import { KNOWN_CURRENCIES } from "@/utils/currency";
import { z } from "zod";

export const schema = z
  .object({
    value: z.number().min(1, "Debe ser mayor a 0"),
    currency: z.enum(KNOWN_CURRENCIES),
    document: z.string().min(1, "Por favor ingrese el documento del destinatario"),
    instantly: z.boolean(),
    date: z.date().optional(),
  })
  .refine(
    data => {
      if (!data.instantly && !data.date) return false;
      return true;
    },
    {
      message: "Por favor ingrese la fecha para la transferencia",
      path: ["date"],
    },
  );
