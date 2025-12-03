import { Request, Response } from 'express'
import { check, validationResult } from 'express-validator'
import Product from '../models/Product.model'

export const createProduct = async (req: Request, res: Response) => {
    try {
        const product = new Product(req.body)
        const savedProduct = await product.save()

        return res.status(201).json({
            status: "success",
            data: savedProduct,
            mensaje: "Producto registrado con exito"
        })
    } catch (error) {
        return res.status(400).json({
            status: "error",
            mensaje: "Error al registrar producto"
        });
    }
}

export const getProducts = async (req: Request, res: Response) => {
    try {
        const products = await Product.findAll({
            order: [
                ['price', 'DESC']
            ]
        });

        return res.status(200).json({
            status: "success",
            data: products,
            mensaje: "Productos obtenidos con exito"
        })
    } catch (error) {
        return res.status(400).json({
            status: "error",
            mensaje: "Error al obtener productos"
        });
    }
}

export const getOneProduct = async (req: Request, res: Response) => {
    try {
        let id = req.params.id

        const product = await Product.findByPk(id)

        if (!product) {
            return res.status(404).json({
                status: "error",
                mensaje: "No existe este producto"
            })
        }

        return res.status(200).json({
            status: "success",
            data: product,
            mensaje: "Producto obtenido con exito"
        })
    } catch (error) {
        return res.status(400).json({
            status: "error",
            mensaje: "Error al obtener producto"
        });
    }
}

export const updateProduct = async (req: Request, res: Response) => {
    try {
        let id = req.params.id

        const product = await Product.findByPk(id)

        if (!product) {
            return res.status(404).json({
                status: "error",
                mensaje: "No existe este producto"
            })
        }

        await product.update(req.body)
        await product.save()

        return res.status(200).json({
            status: "success",
            data: product,
            mensaje: "Producto actualizado con exito"
        })
    } catch (error) {
        return res.status(400).json({
            status: "error",
            mensaje: "Error al actualizar producto"
        });
    }
}

export const updateAvailability = async (req: Request, res: Response) => {
    try {
        let id = req.params.id

        const product = await Product.findByPk(id)

        if (!product) {
            return res.status(404).json({
                status: "error",
                mensaje: "No existe este producto"
            })
        }

        product.availability = !product.dataValues.availability
        await product.save()

        return res.status(200).json({
            status: "success",
            data: product,
            mensaje: "Disponibilidad actualizada con exito"
        })
    } catch (error) {
        return res.status(400).json({
            status: "error",
            mensaje: "Error al actualizar disponibilidad"
        });
    }
}

export const deleteProduct = async (req: Request, res: Response) => {
    try {
        let id = req.params.id

        const product = await Product.findByPk(id)

        if (!product) {
            return res.status(404).json({
                status: "error",
                mensaje: "No existe este producto"
            })
        }

        await product.destroy()

        return res.status(200).json({
            status: "success",
            mensaje: "Producto eliminado con exito"
        })
    } catch (error) {
        return res.status(400).json({
            status: "error",
            mensaje: "Error al eliminar producto"
        });
    }
}

export const prueba = (req: Request, res: Response) => {
    return res.json({ msg: "Desde API" })
}
