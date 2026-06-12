import express from 'express';
import TicketController from '../controllers/TicketController';

const route = express.Router();

route.post('/create', TicketController.create)
route.get('/show', TicketController.show)
route.get('/show/:id', TicketController.showById)
route.put('/update/:id', TicketController.update)
route.delete('/delete/:id', TicketController.delete)

route.patch('/start/:id', TicketController.start)
route.patch('/finish/:id', TicketController.finish)


export default route;