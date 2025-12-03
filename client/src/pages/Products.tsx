import { Link, useLoaderData, type ActionFunctionArgs } from "react-router-dom"
import { getProducts, updateAvailability } from "../services/ProductService"
import { ProductDetails } from "../components/ProductDetails"
import type { TProduct } from "../types"

export const loader = async () => {
  const products = await getProducts()
  return products
}

export const action = async ({ request }: ActionFunctionArgs) => {
  const data = Object.fromEntries(await request.formData())
  await updateAvailability(+data.id)
  
  return {}
}

export const Products = () => {

  const products = useLoaderData<TProduct[]>();

  return (
    <>
      <div className="flex justify-between items-center">
        <h2 className="text-4xl font-bold text-slate-500">
          Productos
        </h2>
        <Link
          to="productos/nuevo"
          className="rounded-md bg-indigo-600 hover:bg-indigo-500 p-3 text-sm font-bold text-white shadow-sm"
        >
          Agregar Producto
        </Link>
      </div>

      <div className="p-2">
        <table className="w-full mt-5 table-auto">
          <thead className="bg-slate-800 text-white">
            <tr>
              <th className="p-2">Producto</th>
              <th className="p-2">Precio</th>
              <th className="p-2">Disponibilidad</th>
              <th className="p-2">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {products.map(product => (
              <ProductDetails key={product.id} product={product} />
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}
