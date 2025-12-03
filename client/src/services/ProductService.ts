import { safeParse } from "valibot"
import { DraftProductSchema, ProductSchema, ProductsSchema, type TProduct } from "../types"
import axios from "axios"
import { toBoolean } from "../helpers"

type TProductData = {
    [k: string]: FormDataEntryValue
}

export const addProduct = async (data: TProductData) => {
    try {
        const result = safeParse(DraftProductSchema, {
            name: data.name,
            price: +data.price
        })

        if (result.success) {
            const url = `${import.meta.env.VITE_API_URL}/api/products/crear`

            await axios.post(url, result.output)

        } else {
            throw new Error('Datos no validos')
        }
    } catch (error) {
        console.log(error)
    }
}


export const getProducts = async () => {
    try {
        const url = `${import.meta.env.VITE_API_URL}/api/products/obtener`

        const { data } = await axios.get(url)

        const result = safeParse(ProductsSchema, data.data)

        if (result.success) {
            return result.output
        } else {
            throw new Error('Hubo un error...')
        }
    } catch (error) {
        console.log(error)
    }
}

export const getProductById = async (id: TProduct['id']) => {
    try {
        const url = `${import.meta.env.VITE_API_URL}/api/products/obtener/${id}`

        const { data } = await axios.get(url)

        const result = safeParse(ProductSchema, data.data)

        if (result.success) {
            return result.output
        } else {
            throw new Error('Hubo un error...')
        }
    } catch (error) {
        console.log(error)
    }
}

export const updateProduct = async (data: TProductData, id: TProduct['id']) => {
    try {
        const result = safeParse(ProductSchema, {
            id,
            name: data.name,
            price: +data.price,
            availability: toBoolean(data.availability.toString())
        })

        if (result.success) {
            const url = `${import.meta.env.VITE_API_URL}/api/products/actualizar/${id}`

            await axios.put(url, result.output)

        } else {
            throw new Error('Datos no validos')
        }
    } catch (error) {
        console.log(error)
    }
}

export const deleteProduct = async (id: TProduct['id']) => {
    try {
        const url = `${import.meta.env.VITE_API_URL}/api/products/eliminar/${id}`

        await axios.delete(url)
    } catch (error) {
        console.log(error)
    }
}

export const updateAvailability = async (id: TProduct['id']) => {
    try {
        const url = `${import.meta.env.VITE_API_URL}/api/products/actualizar-disponibilidad/${id}`

        await axios.patch(url)
    } catch (error) {
        console.log(error)
    }
}