const jsonError = {
    'application/json': { schema: { $ref: '#/components/schemas/Error' } }
}

export default {
    Unauthorized: { description: 'Missing or invalid credentials', content: jsonError },
    Forbidden: { description: 'Token rejected or role not permitted', content: jsonError },
    NotFound: { description: 'User or URL not found', content: jsonError },
    ValidationError: { description: 'Invalid request or registration data', content: jsonError },
    BadRequest: { description: 'Request could not be processed', content: jsonError },
    ServerError: { description: 'Unexpected server error', content: jsonError }
}
