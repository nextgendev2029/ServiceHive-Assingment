import { Router } from 'express';
import { UserController } from '../controllers/user.controller';
import { authenticate } from '../middleware/auth.middleware';
import { authorizeRoles } from '../middleware/role.middleware';
import { ROLES } from '../constants/roles';

const router = Router();

// Protect user management to authenticated ADMIN users only
router.get('/', authenticate, authorizeRoles(ROLES.ADMIN), UserController.getUsers);

export default router;
