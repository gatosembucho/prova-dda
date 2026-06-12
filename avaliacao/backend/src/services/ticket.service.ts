import { createTicketDto, updateTicketDto } from "../dtos/ticketDTO";
import { Ticket } from "../generated/prisma/index";
import { prisma } from "../lib/prisma";

export const createTicket = async(data: createTicketDto)=>{
    const {  title, description, sector, priority,status } = data;

    return await prisma.ticket.create({
        data:{
            title: title,
            description: description,  
            sector: sector, 
            priority: priority,
        }
    });
}
export const showTickets = async()=>{
    return await prisma.ticket.findMany();
}
export const showTicketById = async(id: number)=>{
    return await prisma.ticket.get({
        where: {id: id}
    })

}
export const updateTicket = async(id: number,data: updateTicketDto)=>{
    const {  title, description, sector, priority,status } = data;
    return await prisma.ticket.update({
        where: { id: id},
        data: {title, description, sector, priority,status}
    })
}
export const deleteTicket = async(id: number)=>{
    return await prisma.ticket.delete({
        where: {id: id}
        
    })
}
export const startTicket = async(id: number)=>{
    return await prisma.ticket.patch({
        where: {id: id}
        
    })
}
export const finishTicket = async(id: number)=>{
    return await prisma.ticket.patch({
        where: {id: id}

    })
}