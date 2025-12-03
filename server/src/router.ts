import { Router } from "express";
import { createProduct, deleteProduct, getOneProduct, getProducts, prueba, updateAvailability, updateProduct } from "./controllers/product";
import { body, param } from "express-validator";
import { handleInputErrors } from "./middleware";

const router = Router()
/**
 * @swagger
 *      components:
 *          schemas:
 *              Product:
 *                  type: object
 *                  properties:
 *                      id:
 *                          type: integer
 *                          description: The Product ID
 *                          example: 1
 *                      name:
 *                          type: string
 *                          description: The Product name
 *                          example: Monitor Curvo de 49 pulgadas
 *                      price:
 *                          type: number
 *                          description: The Product price
 *                          example: 300
 *                      availability:
 *                          type: boolean
 *                          description: The Product availability
 *                          example: true
 */

/**
 * @swagger
 * /api/products/obtener:
 *      get:
 *          summary: Get a list of products
 *          tags:
 *              - Products
 *          description: Return a list of products
 *          responses: 
 *              200:
 *                  description: Successful Response
 *                  content: 
 *                      application/json:
 *                          schema:
 *                              type: object
 *                              properties:
 *                                  status:
 *                                      type: string
 *                                      example: sucess
 *                                  data:
 *                                      type: array
 *                                      items:
 *                                          $ref: '#/components/schemas/Product'
 *                                  mensaje:    
 *                                      type: string
 *                                      example: Productos obtenidos con exito        
 */

/**
 * @swagger
 * /api/products/obtener/{id}:
 *      get:
 *          summary: Get a product by ID
 *          tags:
 *              - Products
 *          description: Return a product based on its unique ID
 *          parameters:
 *            - in: path
 *              name: id
 *              description: The ID of the product to retrieve
 *              required: true
 *              schema:
 *                  type: integer
 *          responses: 
 *              200:
 *                  description: Successful Response
 *                  content: 
 *                      application/json:
 *                          schema:
 *                              type: object
 *                              properties:
 *                                  status:
 *                                      type: string
 *                                      example: sucess
 *                                  data:
 *                                      items:
 *                                          $ref: '#/components/schemas/Product'
 *                                  mensaje:    
 *                                      type: string
 *                                      example: Productos obtenidos con exito    
 *              404:
 *                  description: Not Found
 *              400: 
 *                  description: Bad Request - Invalid Id      
 */

/**
 * @swagger
 * /api/products/crear:
 *      post:
 *          summary: Creates a new product
 *          tags: 
 *              - Products
 *          description: Returns a new record in the database
 *          requestBody:
 *              required: true
 *              content:
 *                  application/json:
 *                      schema: 
 *                          type: object
 *                          properties:
 *                              name:
 *                                  type: string
 *                                  example: "Monitor Curso de 49 pulgadas"
 *                              price:
 *                                  type: number
 *                                  example: 300
 *          responses:
 *              201:
 *                  description: Succesful Response
 *                  content: 
 *                      application/json:
 *                          schema:
 *                              type: object
 *                              properties:
 *                                  status:
 *                                      type: string
 *                                      example: sucess
 *                                  data:
 *                                      items:
 *                                          $ref: '#/components/schemas/Product'
 *                                  mensaje:    
 *                                      type: string
 *                                      example: Producto registrado con exito    
 *              400:
 *                  description: Bad Request - Invalid Input Data
 */

/**
 * @swagger
 * /api/products/actualizar/{id}:
 *      put:
 *          summary: Updates a product with user input
 *          tags: 
 *              - Products
 *          description: Returns the updated product
 *          parameters:
 *              - in: path
 *                name: id
 *                description: The ID of the product to retrieve
 *                required: true
 *                schema:
 *                    type: integer
 *          requestBody:
 *              required: true
 *              content:
 *                  application/json:
 *                      schema: 
 *                          type: object
 *                          properties:
 *                              name:
 *                                  type: string
 *                                  example: "Monitor Curso de 49 pulgadas"
 *                              price:
 *                                  type: number
 *                                  example: 300
 *                              availability:
 *                                  type: boolean
 *                                  example: true
 *          responses:
 *              200:
 *                  description: Succesful Response
 *                  content: 
 *                      application/json:
 *                          schema:
 *                              type: object
 *                              properties:
 *                                  status:
 *                                      type: string
 *                                      example: sucess
 *                                  data:
 *                                      items:
 *                                          $ref: '#/components/schemas/Product'
 *                                  mensaje:    
 *                                      type: string
 *                                      example: Producto actualizado con exito    
 *              400:
 *                  description: Bad Request - Invalid Input Data
 *              404:
 *                  description: Product Not Found
 */

/**
 * @swagger
 * /api/products/actualizar-disponibilidad/{id}:
 *      patch:
 *          summary: Update product availability
 *          tags:
 *              - Products
 *          description: Returns the updated availability
 *          parameters:
 *              - in: path
 *                name: id
 *                description: The ID of the product to retrieve
 *                required: true
 *                schema:
 *                    type: integer
 *          responses:
 *              200:
 *                  description: Succesful Response
 *                  content: 
 *                      application/json:
 *                          schema:
 *                              type: object
 *                              properties:
 *                                  status:
 *                                      type: string
 *                                      example: sucess
 *                                  data:
 *                                      items:
 *                                          $ref: '#/components/schemas/Product'
 *                                  mensaje:    
 *                                      type: string
 *                                      example: Disponibilidad actualizada con exito    
 *              400:
 *                  description: Bad Request - Invalid ID
 *              404:
 *                  description: Product Not Found        
 */

/**
 * @swagger
 * /api/products/eliminar/{id}:
 *      delete:
 *          summary: Delete an existing product
 *          tags:
 *              - Products
 *          description: Delete a product of the database
 *          parameters:
 *              - in: path
 *                name: id
 *                description: The ID of the product to retrieve
 *                required: true
 *                schema:
 *                    type: integer
 *          responses:
 *              200:
 *                  description: Succesful Response
 *                  content: 
 *                      application/json:
 *                          schema:
 *                              type: object
 *                              properties:
 *                                  status:
 *                                      type: string
 *                                      example: sucess
 *                                  mensaje:    
 *                                      type: string
 *                                      example: Producto eliminado con exito    
 *              400:
 *                  description: Bad Request - Invalid ID
 *              404:
 *                  description: Product Not Found  
 *              
 */

router.post("/crear",
    body('name').notEmpty().withMessage('El nombre es obligatorio'),
    body('price')
        .isNumeric().withMessage('Valor no valido')
        .notEmpty().withMessage('El precio es obligatorio')
        .custom(value => value > 0).withMessage('Precio no valido'),
    handleInputErrors,
    createProduct
)

router.get("/obtener", getProducts)

router.get("/obtener/:id",
    param('id').isInt().withMessage('ID no valido'),
    handleInputErrors,
    getOneProduct
)

router.put("/actualizar/:id",
    param('id').isInt().withMessage('ID no valido'),
    body('name').notEmpty().withMessage('El nombre es obligatorio'),
    body('price')
        .isNumeric().withMessage('Valor no valido')
        .notEmpty().withMessage('El precio es obligatorio')
        .custom(value => value > 0).withMessage('Precio no valido'),
    body('availability').isBoolean().withMessage('Valor para disponibilidad invalido'),
    handleInputErrors,
    updateProduct
)

router.patch("/actualizar-disponibilidad/:id",
    param('id').isInt().withMessage('ID no valido'),
    handleInputErrors,
    updateAvailability
)

router.delete("/eliminar/:id",
    param('id').isInt().withMessage('ID no valido'),
    handleInputErrors,
    deleteProduct
)

router.get("/", prueba)

export default router