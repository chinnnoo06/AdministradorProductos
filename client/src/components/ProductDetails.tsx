import { Form, Link, redirect, useFetcher, type ActionFunctionArgs } from "react-router-dom"
import { formatCurrency } from "../helpers"
import type { TProduct } from "../types"
import { deleteProduct } from "../services/ProductService"

type TProductDetailsProps = {
    product: TProduct
}

export const action = async ({ params }: ActionFunctionArgs) => {
    if (params.id !== undefined) {
        await deleteProduct(+params.id)
        return redirect('/')
    }
}

export const ProductDetails = ({ product }: TProductDetailsProps) => {

    const fetcher = useFetcher()
    const isAvailable = product.availability

    return (
        <tr className="border-b ">
            <td className="p-3 text-lg text-gray-800">
                {product.name}
            </td>
            <td className="p-3 text-lg text-gray-800">
                {formatCurrency(product.price)}
            </td>
            <td className="p-3 text-lg text-gray-800">
                <fetcher.Form method="POST">
                    <button
                        type='submit'
                        name="id"
                        value={product.id}
                        className={`${isAvailable ? 'text-black' : 'text-red-600'} rounded-lg w-full p-2 uppercase font-bold text-xs border border-black-100 hover:cursor-pointer`}
                    >
                        {isAvailable ? 'Disponible' : 'No Disponible'}
                    </button>
                </fetcher.Form>
                
            </td>
            <td className="p-3 text-lg text-gray-800 ">
                <div className="flex gap-2 items-center">
                    <Link
                        to={`/productos/${product.id}/editar`}
                        className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg w-full p-2 uppercase font-bold text-xs text-center"
                    >Editar</Link>

                    <Form className="w-full" method="POST" action={`productos/${product.id}/eliminar`} onSubmit={(e) => {
                        if( !confirm('¿Eliminar?')){
                            e.preventDefault()
                        }
                    }}>
                        <input
                            type="submit"
                            value="Eliminar"
                            className="bg-red-600 hover:bg-red-700 text-white rounded-lg w-full p-2 uppercase font-bold text-xs text-center"
                        />

                    </Form>

                </div>
            </td>
        </tr>
    )
}
