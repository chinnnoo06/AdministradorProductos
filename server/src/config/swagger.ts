import swaggerJSDoc from 'swagger-jsdoc'
import { SwaggerUiOptions } from 'swagger-ui-express'

const options: swaggerJSDoc.Options = {
    definition: {
        openapi: '3.1.0',
        tags: [
            {
                name: 'Products',
                description: 'API operations relaed to products'
            }
        ],
        info: {
            title: "REST API Node.js / Express / TypeScript",
            version: "1.0.0",
            description: "API Docs for Products"
        }
    },

    apis: ['./src/router.ts']
}

const swaggerSpec = swaggerJSDoc(options)

export default swaggerSpec