import { createBrowserRouter } from 'react-router-dom'
import { Layout } from './layouts/Layout'
import { loader as productsLoader, Products, action as updateAvialibilityAction } from './pages/Products'
import { NewProducs, action as newProductAction } from './pages/NewProducs'
import { action as editProductAction, EditProduct, loader as editProductLoader } from './pages/EditProduct'
import { action as deleteProductAction } from './components/ProductDetails'

export const Router = createBrowserRouter([
    {
        path: '/',
        element: <Layout />,
        children: [
            {
                index: true,
                element: <Products/>,
                loader: productsLoader,
                action: updateAvialibilityAction
            },
            {
                path: 'productos/nuevo',
                element: <NewProducs/>,
                action: newProductAction
            },
            {
                path: 'productos/:id/editar',
                element: <EditProduct/>,
                loader: editProductLoader,
                action: editProductAction
            },
            {
                path: 'productos/:id/eliminar',
                action: deleteProductAction
            }
        ]
    }
])