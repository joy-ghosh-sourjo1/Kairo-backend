const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface ValidateUserFormOptions {
  requirePassword: boolean; // signup → true, member-add → false
}

export function validateUserForm(
  data: Record<string, unknown>,
  options: ValidateUserFormOptions
): string[] {
  const errors: string[] = [];
  const { name, email, password, photo_url } = data;

  // name
  if (typeof name !== "string" || name.trim().length < 2 || name.trim().length > 100) {
    errors.push("name must be a string between 2 and 100 characters");
  }

  // email
  if (typeof email !== "string" || !EMAIL_REGEX.test(email.trim())) {
    errors.push("email must be a valid email address");
  }

  // password — conditional
  if (options.requirePassword) {
    if (typeof password !== "string" || password.length < 8) {
      errors.push("password must be at least 8 characters");
    }
  } else if (password !== undefined) {
    errors.push("password is not accepted for this operation");
  }


  if (photo_url !== undefined && photo_url !== null) {
    if (typeof photo_url !== "string") {
      errors.push("photo_url must be a string");
    } else {
      try {
        new URL(photo_url);
      } catch {
        errors.push("photo_url must be a valid URL");
      }
    }
  }

  return errors;
}

export function validateLoginFields(data: Record<string, unknown>): string[] {
  const errors: string[] = [];
  const { email, password } = data;

  if (typeof email !== "string" || !EMAIL_REGEX.test(email.trim())) {
    errors.push("email must be a valid email address");
  }
  if (typeof password !== "string" || password.length === 0) {
    errors.push("password is required");
  }
  return errors;
}