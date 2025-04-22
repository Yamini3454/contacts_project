import { Router } from 'express';
import contactController from '../controllers/contactController.js';
import validateToken from '../middleware/validateTokenHandler.js';

const router = Router();

const { getContacts, createContact, getContact, updateContact, deleteContact } = contactController;


router.use(validateToken);

router.route("/").get(getContacts).post(createContact);

router.route("/:id").get(getContact).put(updateContact).delete(deleteContact);


export default router;
