import { z } from "zod";

export const registerUserSchema = z
  .object({
    email: z
      .string()
      .trim()
      .min(1, {
        message: "O campo e-mail deve ser preenchido.",
      })
      .email({
        message: "O formato do e-mail é inválido.",
      }),

    password: z
      .string()
      .min(1, {
        message: "O campo senha deve ser preenchido.",
      })
      .min(8, {
        message: "A senha deve ter pelo menos 8 caracteres.",
      })
      .regex(/[a-z]/, {
        message: "A senha deve conter pelo menos uma letra minúscula.",
      })
      .regex(/[A-Z]/, {
        message: "A senha deve conter pelo menos uma letra maiúscula.",
      })
      .regex(/[0-9]/, {
        message: "A senha deve conter pelo menos um número.",
      })
      .regex(/[!@#$%^&*(),.?":{}|<>]/, {
        message: "A senha deve conter pelo menos um caractere especial.",
      }),

    confirmPassword: z.string().min(1, {
      message: "O campo confirmação de senha deve ser preenchido.",
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "As senhas não coincidem.",
    path: ["confirmPassword"],
  });

export type RegisterUserInputValidation = z.infer<typeof registerUserSchema>;
