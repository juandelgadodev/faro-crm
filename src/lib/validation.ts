export interface ClientInput {
  name: string;
  contact: string;
  email: string;
  phone: string;
  city: string;
}

export type ClientErrors = Partial<Record<"name" | "email", "errorName" | "errorEmail">>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateClient(input: ClientInput): ClientErrors {
  const errors: ClientErrors = {};
  const name = input.name.trim();
  if (name.length < 2 || name.length > 80) errors.name = "errorName";
  if (!EMAIL.test(input.email.trim())) errors.email = "errorEmail";
  return errors;
}

export function validDeal(title: string, value: number): boolean {
  return title.trim().length > 0 && Number.isFinite(value) && value > 0;
}
