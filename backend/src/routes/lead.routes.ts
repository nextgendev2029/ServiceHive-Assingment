import { Router } from 'express';
import { LeadController } from '../controllers/lead.controller';
import { authenticate } from '../middleware/auth.middleware';
import { validate } from '../middleware/validate.middleware';
import {
  createLeadSchema,
  updateLeadSchema,
  deleteLeadSchema,
  getLeadSchema,
} from '../schemas/lead.schema';

const router = Router();

// Protect all routes in this router with JWT auth
router.use(authenticate);

// Export leads CSV endpoint (Must be defined BEFORE the GET /:id route)
router.get('/export/csv', LeadController.exportLeadsCSV);

// Lead CRUD Endpoints
router.post('/', validate(createLeadSchema), LeadController.createLead);
router.get('/', LeadController.getLeads);
router.get('/:id', validate(getLeadSchema), LeadController.getLeadById);
router.patch('/:id', validate(updateLeadSchema), LeadController.updateLead);
router.delete('/:id', validate(deleteLeadSchema), LeadController.deleteLead);

export default router;
