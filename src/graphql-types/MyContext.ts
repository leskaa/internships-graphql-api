import { Request, Response } from 'express';
import 'express-session';

declare module 'express-session' {
  interface SessionData {
    userId?: string;
  }
}

export default interface MyContext {
  req: Request;
  res: Response;
}
