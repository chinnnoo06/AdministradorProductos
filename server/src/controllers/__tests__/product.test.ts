
import request from 'supertest'
import server from '../../server'

describe('POST /api/products/crear', () => {
    it('should display validation errors', async () => {
        const res = await request(server).post('/api/products/crear').send({})

        expect(res.status).toBe(400)
        expect(res.body).toHaveProperty("errors")
        expect(res.body.errors).toHaveLength(4)

        expect(res.status).not.toBe(404)
        expect(res.status).not.toBe(201)
    })

    it('should validate that the price is greater than 0', async () => {
        const res = await request(server).post('/api/products/crear').send({
            name: "Mouse - Testing",
            price: 0
        })

        expect(res.status).toBe(400)
        expect(res.body).toHaveProperty("errors")
        expect(res.body.errors).toHaveLength(1)

        expect(res.status).not.toBe(404)
        expect(res.status).not.toBe(201)
    })

    it('should validate that the price is a number and greater than 0', async () => {
        const res = await request(server).post('/api/products/crear').send({
            name: "Mouse - Testing",
            price: "hola"
        })

        expect(res.status).toBe(400)
        expect(res.body).toHaveProperty("errors")
        expect(res.body.errors).toHaveLength(2)

        expect(res.status).not.toBe(404)
        expect(res.status).not.toBe(201)
    })

    it('should create a new product', async () => {
        const res = await request(server).post('/api/products/crear').send({
            name: "Mouse - Testing",
            price: 100
        })

        expect(res.status).toBe(201)
        expect(res.body.status).toBe("success")
        expect(res.body).toHaveProperty('data')

        expect(res.status).not.toBe(400)
        expect(res.status).not.toBe(200)
        expect(res.body).not.toHaveProperty("errors")
    })
})

describe('GET /api/products/obtener', () => {
    it('should check if api/products/obtener url exist', async () => {
        const res = await request(server).get('/api/products/obtener')
        expect(res.status).not.toBe(404)
    })

    it('should GET a JSON response with products', async () => {
        const res = await request(server).get('/api/products/obtener')

        expect(res.status).toBe(200)
        expect(res.headers['content-type']).toMatch(/json/)
        expect(res.body).toHaveProperty("data")

        expect(res.status).not.toBe(400)
        expect(res.status).not.toBe(404)
        expect(res.body.status).not.toBe("error")
    })
})

describe('GET /api/products/obtener/:id', () => {
    it('should return 404 response for a non-existent product', async () => {
        const productId = 54155
        const res = await request(server).get(`/api/products/obtener/${productId}`)

        expect(res.status).toBe(404)
        expect(res.body.status).toBe("error")
        expect(res.body.mensaje).toBe("No existe este producto")

        expect(res.status).not.toBe(200)
        expect(res.body).not.toHaveProperty('data')
    })

    it('should check a valid ID in the URL', async () => {
        const productId = "hola"
        const res = await request(server).get(`/api/products/obtener/${productId}`)

        expect(res.status).toBe(400)
        expect(res.body).toHaveProperty("errors")
        expect(res.body.errors).toHaveLength(1)
        expect(res.body.errors[0].msg).toBe("ID no valido")
    })

    it('get a JSON response for a single product', async () => {
        const productId = 1
        const res = await request(server).get(`/api/products/obtener/${productId}`)

        expect(res.status).toBe(200)
        expect(res.body).toHaveProperty('data')
    })
})

describe('PUT /api/products/actualizar/:id', () => {

    it('should check a valid ID in the URL', async () => {
        const productId = "hola"
        const res = await request(server).put(`/api/products/actualizar/${productId}`).send({
            name: "Mause - Testing",
            price: 100,
            availability: true
        })

        expect(res.status).toBe(400)
        expect(res.body).toHaveProperty("errors")
        expect(res.body.errors).toHaveLength(1)
        expect(res.body.errors[0].msg).toBe("ID no valido")
    })

    it('should display validation error messages when updating a product', async () => {
        const productId = 1
        const res = await request(server).put(`/api/products/actualizar/${productId}`).send({})

        expect(res.status).toBe(400)
        expect(res.body).toHaveProperty('errors')
        expect(res.body.errors).toHaveLength(5)

        expect(res.status).not.toBe(200)
        expect(res.body).not.toHaveProperty('data')
    })

    it('should validate that the price is greater than 0', async () => {
        const productId = 1
        const res = await request(server).put(`/api/products/actualizar/${productId}`).send({
            name: "Mause - Testing",
            price: 0,
            availability: true
        })

        expect(res.status).toBe(400)
        expect(res.body).toHaveProperty('errors')
        expect(res.body.errors).toHaveLength(1)
        expect(res.body.errors[0].msg).toBe("Precio no valido")

        expect(res.status).not.toBe(200)
        expect(res.body).not.toHaveProperty('data')
    })

    it('should return 404 response for a non-existent product', async () => {
        const productId = 1848
        const res = await request(server).put(`/api/products/actualizar/${productId}`).send({
            name: "Mause - Testing",
            price: 100,
            availability: true
        })

        expect(res.status).toBe(404)
        expect(res.body.status).toBe("error")
        expect(res.body.mensaje).toBe("No existe este producto")

        expect(res.status).not.toBe(200)
        expect(res.body).not.toHaveProperty('data')
    })

    it('should update an existing product with valid data', async () => {
        const productId = 1
        const res = await request(server).put(`/api/products/actualizar/${productId}`).send({
            name: "Mause - Testing",
            price: 100,
            availability: true
        })

        expect(res.status).toBe(200)
        expect(res.body).toHaveProperty('data')

        expect(res.status).not.toBe(400)
        expect(res.body.status).not.toBe("error")
    })
})

describe('PATCH /api/products/actualizar-disponibilidad/:id', () => {

    it('should return 404 response for a non-existent product', async () => {
        const productId = 1848
        const res = await request(server).patch(`/api/products/actualizar-disponibilidad/${productId}`)

        expect(res.status).toBe(404)
        expect(res.body.status).toBe("error")
        expect(res.body.mensaje).toBe("No existe este producto")

        expect(res.status).not.toBe(200)
        expect(res.body).not.toHaveProperty('data')
    })

    it('should update the availability of an existing product with valid data', async () => {
        const productId = 1
        const res = await request(server).patch(`/api/products/actualizar-disponibilidad/${productId}`)

        expect(res.status).toBe(200)
        expect(res.body).toHaveProperty('data')

        expect(res.status).not.toBe(400)
        expect(res.status).not.toBe(404)
        expect(res.body.status).not.toBe("error")
    })
})

describe('DELETE /api/products/actualizar/:id', () => {

    it('should check a valid ID in the URL', async () => {
        const productId = "hola"
        const res = await request(server).delete(`/api/products/eliminar/${productId}`)

        expect(res.status).toBe(400)
        expect(res.body).toHaveProperty("errors")
        expect(res.body.errors).toHaveLength(1)
        expect(res.body.errors[0].msg).toBe("ID no valido")
    })

    it('should return 404 response for a non-existent product', async () => {
        const productId = 1848
        const res = await request(server).delete(`/api/products/eliminar/${productId}`)

        expect(res.status).toBe(404)
        expect(res.body.status).toBe("error")
        expect(res.body.mensaje).toBe("No existe este producto")

        expect(res.status).not.toBe(200)
        expect(res.body).not.toHaveProperty('data')
    })


    it('should delete an existing product', async () => {
        const productId = 1
        const res = await request(server).delete(`/api/products/eliminar/${productId}`)

        expect(res.status).toBe(200)
        expect(res.body.status).toBe("success")

        expect(res.status).not.toBe(400)
        expect(res.status).not.toBe(404)
        expect(res.body.status).not.toBe("error")
    })

})