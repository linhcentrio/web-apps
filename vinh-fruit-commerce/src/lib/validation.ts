import { z } from 'zod';

/** Reject ASCII control chars < 0x20 except \n (0x0A) and \t (0x09) */
export const safeString = z.string().refine(
  (s) => !/[\x00-\x08\x0B\x0C\x0E-\x1F]/.test(s),
  { message: 'Chứa ký tự không hợp lệ' }
);

export const createOrderSchema = z.object({
  items: z
    .array(
      z.object({
        productId: z.string().min(1),
        quantity: z.number().positive(),
      })
    )
    .min(1),
  receiverName: safeString.min(1).max(200),
  receiverPhone: z.string().min(9).max(15),
  shippingAddress: safeString.min(5).max(500),
  paymentMethod: z.enum(['cod', 'bank_deposit', 'bank_full']),
  depositAmount: z.number().nonnegative().optional(),
  deliveryNote: safeString.max(500).optional(),
});

export const updateStatusSchema = z.object({
  status: z.string().min(1),
  note: z.string().max(500).optional(),
});

export const contactRequestSchema = z.object({
  fullName: safeString.min(1).max(200),
  phone: z.string().min(9).max(15),
  email: z.string().email().optional(),
  topic: z.string().max(100).optional(),
  message: safeString.min(1).max(2000),
});

export const agentCreateOrderSchema = createOrderSchema.extend({
  channel: z.string().default('agent'),
  customer: z
    .object({
      fullName: z.string().optional(),
      phone: z.string().min(9).max(15),
      email: z.string().email().optional(),
      facebookId: z.string().optional(),
      zaloId: z.string().optional(),
    })
    .optional(),
});

/** Discriminated union result type for validation */
export type ValidationResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: string; details: z.ZodIssue[] };

/** Validate data against a Zod schema, returning a discriminated union */
export function validate<T>(
  schema: z.ZodSchema<T>,
  data: unknown
): ValidationResult<T> {
  const result = schema.safeParse(data);
  if (result.success) {
    return { ok: true, data: result.data };
  }
  return { ok: false, error: 'invalid_input', details: result.error.issues };
}
