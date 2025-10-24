import z from 'zod';

const schema = z.object({
  VITE_APP_CLARITY_ID: z.string().min(1),
});

schema.parse(process.env);
