import { IUserDocument } from './common';

declare global {
  namespace Express {
    interface User extends IUserDocument {}
    interface Request {
      user?: IUserDocument;
    }
  }
}
