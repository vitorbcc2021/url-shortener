export default {
    RegisterRequest: {
        type: 'object',
        required: ['username', 'password', 'confirmPassword'],
        properties: {
            username: { type: 'string', example: 'alex' },
            password: { type: 'string', format: 'password', example: 'strong-password' },
            confirmPassword: { type: 'string', format: 'password', example: 'strong-password' }
        }
    },
    LoginRequest: {
        type: 'object',
        required: ['username', 'password'],
        properties: {
            username: { type: 'string', example: 'alex' },
            password: { type: 'string', format: 'password' }
        }
    },
    UrlCreateRequest: {
        type: 'object',
        required: ['originalUrl'],
        properties: { originalUrl: { type: 'string', example: 'https://example.com/page' } }
    },
    UrlUpdateRequest: {
        type: 'object',
        required: ['newUrl'],
        properties: { newUrl: { type: 'string', example: 'https://example.com/updated' } }
    },
    Url: {
        type: 'object',
        properties: {
            originalUrl: { type: 'string' },
            shortUrl: { type: 'string', description: 'Short code used at /{shortUrl}' },
            owner: { type: 'string' }
        }
    },
    UrlCreateResponse: {
        type: 'object',
        properties: {
            originalUrl: { type: 'string' },
            shortenUrl: { type: 'integer' },
            owner: { type: 'string' }
        }
    },
    UrlUpdateResponse: {
        type: 'object',
        properties: { originalUrl: { type: 'string' } }
    },
    TokenResponse: {
        type: 'object',
        properties: { token: { type: 'string', description: 'JWT bearer token' } }
    },
    Error: {
        type: 'object',
        properties: {
            error: { type: 'string' },
            message: { type: 'string' },
            res: { type: 'string' },
            requiredRoles: { type: 'array', items: { type: 'string' } },
            userRoles: { type: 'string' }
        },
        additionalProperties: true
    }
}
