import { User, generateHash } from "~/server/models/user.model"
import { doLogin  } from "./login"

export default defineEventHandler(async (event) => {
	const body = await readBody(event)
	const { email, password } = body

	if (!email || !password) {
		throw createError({
			statusCode: 400,
			message: 'Email and password are required',
		})
	}

	let user = await User.findUserByEmail(email)
	if (user) {
		try {
			const loginToken = await doLogin(email, password, user)
			return loginToken
		} catch (error) {
			throw createError({
				statusCode: 401,
				message: 'Invalid username or password',
			})
		}
	}
		
	try {
		const createdUser = await User.createUser({ email, password: await generateHash(password), is_admin: false, created_at: new Date(), updated_at: new Date() })
		console.log(createdUser)
	} catch (error) {
		throw createError({
			statusCode: 400,
			message: error.message,
		})
	}
	return { message: 'Register successful' }
})