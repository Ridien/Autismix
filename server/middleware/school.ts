import jwt from 'jsonwebtoken'

export default defineEventHandler(async (event) => {
    const url = event?.node?.req?.url
    const isSchoolRoute = url?.startsWith('/api/school')

    if (!isSchoolRoute) {
        return
    }

    const authorizationHeader = event?.node?.req?.headers?.authorization
    if (!authorizationHeader) {
        throw createError({ statusCode: 401, message: 'Unauthorized' })
    }
    const token = authorizationHeader.split(' ')[1]
    if (!token) {
        throw createError({
            statusCode: 401,
            message: 'Unauthorized'
        })
    }

    try {
        const payload = jwt.verify(token, process.env.JWT_SECRET!) as {
            permissions: string[]
        }

        if (!payload.permissions.includes('coordinator')) {
            throw createError({
                statusCode: 403,
                message: 'Forbidden'
            })
        }

        event.context.auth = payload

    } catch (error) {
        throw createError({
            statusCode: 401,
            message: 'Unauthorized'
        })
    }



})
