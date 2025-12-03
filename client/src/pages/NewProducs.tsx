import { Link, Form, useActionData, type ActionFunctionArgs, redirect } from "react-router-dom"
import { ErrorMessage } from "../components/ErrorMessage"
import { addProduct } from "../services/ProductService"
import { FormProduct } from "../components/FormProduct"

export const action = async ({ request }: ActionFunctionArgs) => {
  const data = Object.fromEntries(await request.formData())

  let error = ''

  if (Object.values(data).includes('')) {
    error = "Todos los campos son obligatorios"
  }

  if (error.length) {
    return error
  }

  await addProduct(data)

  return redirect('/')
}

export const NewProducs = () => {

  const error = useActionData() as string

  return (
    <>
      <div className="flex justify-between items-center">
        <h2 className="text-4xl font-bold text-slate-500">
          Agregar Producto
        </h2>
        <Link
          to="/"
          className="rounded-md bg-indigo-600 hover:bg-indigo-500 p-3 text-sm font-bold text-white shadow-sm"
        >
          Volver a Productos
        </Link>
      </div>

      {error && (
        <ErrorMessage>{error}</ErrorMessage>
      )}

      <Form
        className="mt-10"
        method="POST"
      >

        <FormProduct />

        <input
          type="submit"  
          className="mt-5 w-full bg-indigo-600 p-2 text-white font-bold text-lg cursor-pointer rounded"
          value="Registrar Producto"
        />
      </Form>
    </>
  )
}
