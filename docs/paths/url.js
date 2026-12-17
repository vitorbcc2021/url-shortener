const shortCode = {
    in: 'path', name: 'shortUrl', required: true,
    description: 'Short code returned when the URL was created',
    schema: { type: 'string' }
}

export default {
    '/': {
        post: {
            summary: 'Create a shortened URL',
            tags: ['URL'],
            security: [{ BearerAuth: [] }],
            requestBody: {
                required: true,
                content: { 'application/json': { schema: { $ref: '#/components/schemas/UrlCreateRequest' } } }
            },
            responses: {
                201: {
                    description: 'Short URL created',
                    content: { 'application/json': { schema: { $ref: '#/components/schemas/UrlCreateResponse' } } }
                },
                400: { $ref: '#/components/responses/BadRequest' },
                401: { $ref: '#/components/responses/Unauthorized' },
                403: { $ref: '#/components/responses/Forbidden' }
            }
        }
    },
    '/urls': {
        get: {
            summary: 'List the authenticated user’s URLs',
            tags: ['URL'],
            security: [{ BearerAuth: [] }],
            responses: {
                200: {
                    description: 'URLs owned by the authenticated user (an empty array when none exist)',
                    content: {
                        'application/json': {
                            schema: { type: 'array', items: { $ref: '#/components/schemas/Url' } }
                        }
                    }
                },
                401: { $ref: '#/components/responses/Unauthorized' },
                403: { $ref: '#/components/responses/Forbidden' },
                404: { $ref: '#/components/responses/NotFound' }
            }
        }
    },
    '/delRecruiterUrls': {
        delete: {
            summary: 'Delete all URLs belonging to the authenticated user',
            description: 'Used to clean up URLs created with a recruiter demo account. It deletes URLs for whichever user is in the token.',
            tags: ['URL'],
            security: [{ BearerAuth: [] }],
            responses: {
                204: { description: 'URLs deleted' },
                400: { $ref: '#/components/responses/BadRequest' },
                401: { $ref: '#/components/responses/Unauthorized' },
                403: { $ref: '#/components/responses/Forbidden' }
            }
        }
    },
    '/{shortUrl}': {
        get: {
            summary: 'Redirect to the original URL',
            description: 'Opening a short code returns an HTTP redirect; use the short link in a browser to follow it.',
            tags: ['URL'],
            parameters: [shortCode],
            responses: {
                302: {
                    description: 'Redirect to the original URL',
                    headers: { Location: { description: 'Redirect destination', schema: { type: 'string' } } }
                },
                404: { $ref: '#/components/responses/NotFound' },
                500: { $ref: '#/components/responses/ServerError' }
            }
        },
        put: {
            summary: 'Update a URL owned by the authenticated user',
            tags: ['URL'],
            security: [{ BearerAuth: [] }],
            parameters: [shortCode],
            requestBody: {
                required: true,
                content: { 'application/json': { schema: { $ref: '#/components/schemas/UrlUpdateRequest' } } }
            },
            responses: {
                201: {
                    description: 'URL updated',
                    content: { 'application/json': { schema: { $ref: '#/components/schemas/UrlUpdateResponse' } } }
                },
                400: { $ref: '#/components/responses/BadRequest' },
                401: { $ref: '#/components/responses/Unauthorized' },
                403: { $ref: '#/components/responses/Forbidden' },
                404: { $ref: '#/components/responses/NotFound' }
            }
        },
        delete: {
            summary: 'Delete a URL owned by the authenticated user',
            tags: ['URL'],
            security: [{ BearerAuth: [] }],
            parameters: [shortCode],
            responses: {
                204: { description: 'URL deleted' },
                400: { $ref: '#/components/responses/BadRequest' },
                401: { $ref: '#/components/responses/Unauthorized' },
                403: { $ref: '#/components/responses/Forbidden' },
                404: { $ref: '#/components/responses/NotFound' }
            }
        }
    }
}
