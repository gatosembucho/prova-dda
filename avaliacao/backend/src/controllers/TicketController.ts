import { Request, Response } from "express";
import { createTicketDto, updateTicketDto } from "../dtos/ticketDTO";
import { createTicket, showTickets, showTicketById, updateTicket, deleteTicket, startTicket, finishTicket   } from "../services/ticket.service";

export default class TicketController {
    static async create(req: Request,res: Response){
        const data: createTicketDto = req.body;
        try {
            await createTicket(data);

            return res.status(200).send({ response: 'Ticket criado!' });
        }
        catch (e) {
            return res.status(500).send({ response: 'Ocorreu algum erro no servidor.' });
        }

    }

    static async show(req: Request,res: Response){
        try {
            const tickets = await showTickets();

            return res.status(200).send(tickets);
        }
        catch(e) {
            return res.status(500).send({ response: 'Ocorreu algum erro no servidor.' });
        }
    }

    static async showById(req: Request,res: Response){
        const id = parseInt(req.params[0],10);

        try{
            const idTicket = await showTicketById(id);
            return res.status(200).send(idTicket);

        }
        catch (e) {
            return res.status(500).send({ response: 'Ocorreu algum erro no servidor.' });
        }
    }

    static async update(req: Request,res: Response){
        try {
            const id = parseInt(req.params[0], 10);
            const data: updateTicketDto = req.body;

            await updateTicket(id ,data);
            return res.status(200).send({response: 'Ticket atualizado!' });

        }
        catch (e) {
            return res.status(500).send({ response: 'Ocorreu algum erro no servidor.' });
        }
    }

    static async delete(req: Request,res: Response){
        const id = parseInt(req.params[0], 10);
        
        try {
            await deleteTicket(id);
            return res.status(200).send({ response: 'Deletado!' });
        }
        catch (e) {
            return res.status(500).send({ response: 'Ocorreu algum erro no servidor.' });
        }
    }

    static async start(req: Request,res: Response){
        const id = parseInt(req.params[0], 10);

        try {
            await startTicket(id)
            return res.status(200).send({ response: 'Ticket iniciado'});
        }
        catch (e) {
            return res.status(500).send({ response: 'Ocorreu algum erro no servidor.' });
        }
    }

    static async finish(req: Request,res: Response){
        const id = parseInt(req.params[0], 10);
        
        try{
            await finishTicket(id)
            return res.status(200).send({ response: 'Ticket iniciado'});
        }
            catch (e) {
            return res.status(500).send({ response: 'Ocorreu algum erro no servidor.' });
    }
    }
}