import { KNOWN_CURRENCIES } from "@/utils/currency";
import { z } from "zod";

export const schema = z
  .object({
    value: z.number().min(1, "Must be greater than 0"),
    currency: z.enum(KNOWN_CURRENCIES),
    document: z.string().min(1, "Cannot be empty"),
    instantly: z.boolean(),
    date: z.date().optional(),
  })
  .refine(
    data => {
      if (!data.instantly && !data.date) return false;
      return true;
    },
    {
      message: "Fecha de transferencia requerida",
      path: ["date"],
    },
  );
