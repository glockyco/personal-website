import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
  PUBLIC_CONTACT_EMAIL_B64: {
    description:
      'Base64-encoded contact email address that the copy button decodes in the browser. Empty disables copying.',
    public: true,
    static: true,
    schema: (value: string | undefined) => value ?? ''
  }
});
