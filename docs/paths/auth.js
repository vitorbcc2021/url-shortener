const tokenResponse = {
    description: 'JWT issued successfully',
    content: { 'application/json': { schema: { $ref: '#/components/schemas/TokenResponse' } } }
}

export default {
    '/auth/register': {
        post: {
            summary: 'Register a user',
            tags: ['Authentication'],
            requestBody: {
                required: true,
                content: { 'application/json': { schema: { $ref: '#/components/schemas/RegisterRequest' } } }
            },
            responses: {
                201: tokenResponse,
                400: { $ref: '#/components/responses/ValidationError' }
            }
        }
    },
    '/auth/login': {
        post: {
            summary: 'Log in with username and password',
            tags: ['Authentication'],
            requestBody: {
                required: true,
                content: { 'application/json': { schema: { $ref: '#/components/schemas/LoginRequest' } } }
            },
            responses: {
                200: tokenResponse,
                401: { $ref: '#/components/responses/Unauthorized' },
                404: { $ref: '#/components/responses/NotFound' },
                400: { $ref: '#/components/responses/BadRequest' }
            }
        }
    },
    '/auth/recruiter': {
        get: {
            summary: 'Get a recruiter demo token',
            description: 'Returns a token for the preconfigured Recruiter-Profile account. The account must exist in the database. This token expires after 30 minutes.',
            tags: ['Authentication'],
            responses: {
                200: tokenResponse,
                404: { $ref: '#/components/responses/NotFound' },
                400: { $ref: '#/components/responses/BadRequest' }
            }
        }
    }
}
