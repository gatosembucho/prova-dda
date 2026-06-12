import { NextFunction, Request, Response} from "express";

export const validateCreate = (req: Request,res: Response,next: NextFunction)=>{
    const {title, description,priority, sector} = req.body
    if (!title || title<10 || !description || priority){
        return res.status(400).send({response: 'Dados incorretos'})
    }

}
export const validateUpdate = (req: Request,res: Response,next: NextFunction)=>{
    const {title, description,priority, sector} = req.body
    if (!title || title<10 || !description){
        return res.status(400).send({response: 'Dados incorretos'})
    }
}
export const validateDelete = (req: Request,res: Response,next: NextFunction)=>{
    const { id } = req.params;
    if (!id){
        return res.status(400).send({ response: "Usuario não encontrado." })
    }
    
}


