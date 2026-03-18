import { NextResponse } from "next/server";

import { hashPassword } from "@/lib/auth/password";
import { createUser, findUserByEmail } from "@/lib/auth/user";
import { isValidEmail, normalizeEmail, validatePassword } from "@/lib/auth/validation";

type RegisterRequestBody = {
  email?: string;
  password?: string;
};

export async function POST(request: Request) {
  let body: RegisterRequestBody;

  try {
    body = (await request.json()) as RegisterRequestBody;
  } catch {
    return NextResponse.json({ message: "Invalid JSON payload." }, { status: 400 });
  }

  if (!body.email || !body.password) {
    return NextResponse.json({ message: "Email and password are required." }, { status: 400 });
  }

  const email = normalizeEmail(body.email);

  if (!isValidEmail(email)) {
    return NextResponse.json({ message: "Invalid email format." }, { status: 400 });
  }

  const passwordValidationError = validatePassword(body.password);

  if (passwordValidationError) {
    return NextResponse.json({ message: passwordValidationError }, { status: 400 });
  }

  const existingUser = await findUserByEmail(email);

  if (existingUser) {
    return NextResponse.json({ message: "Email is already registered." }, { status: 409 });
  }

  const passwordHash = await hashPassword(body.password);
  const user = await createUser(email, passwordHash);

  return NextResponse.json(
    {
      id: user.id,
      email: user.email,
      createdAt: user.createdAt,
    },
    { status: 201 },
  );
}
