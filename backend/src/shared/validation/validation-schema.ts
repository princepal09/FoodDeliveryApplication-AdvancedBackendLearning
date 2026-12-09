// import type { ZodTypeAny } from 'zod';

// export interface ValidationSchema {
//   body?: ZodTypeAny;
//   query?: ZodTypeAny;
//   params?: ZodTypeAny;
// }

import { ZodType } from 'zod';

export interface ValidationSchema {
  body?: ZodType;
  params?: ZodType;
  query?: ZodType;
}
