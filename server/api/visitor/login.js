import { User } from "~/server/models/user.model"
import { Coordinator } from "~/server/models/coordinator.model"
import jwt from 'jsonwebtoken'

export default defineEventHandler(async (event) => {
	const body = await readBody(event)
	const { email, password } = body

	if (!email || !password) {
		throw createError({
			statusCode: 400,
			message: 'Email and password are required',
		})
	}
	try {
		const login = await doLogin(email, password)
		return login
	} catch (error) {
		throw createError({
			statusCode: 401,
			message: 'Invalid username or password',
		})
	}
})

export const doLogin = async (email, password, user = null) => {
	if (!user) {
		user = await User.findUserByEmail(email)
		if (!user) {
			throw createError({
				statusCode: 401,
				message: 'Invalid username or password',
			})
		}
	}
	try {
		user.validatePassword(password)
		let token = null
		if (user.is_admin) {
			token = jwt.sign({ user: { username: user.email, userId: user.id }, permissions: ['admin'] }, process.env.JWT_SECRET, {
				expiresIn: "24h",
			})
			return { message: 'Login successful', data: {
				token: token,
				isAdmin: user.is_admin
			}}
			return true
		} else {
			try {
				const coordinator = await Coordinator.getCoordinatorByUserId(user.id)
				if(!coordinator) {
					throw createError({
						statusCode: 401,
						message: 'Invalid username or password',
					})
				}
				token = jwt.sign({ user: { username: user.email, userId: user.id, schoolId: coordinator.school_id }, permissions: ['coordinator'] }, process.env.JWT_SECRET, {
					expiresIn: "24h",
				})
				return { message: 'Login successful', data: {
					token: token,
					isCoordinator: true,
					schoolId: coordinator.school_id
				}
				}
			} catch (error) {
				throw createError({
					statusCode: 401,
					message: 'Invalid username or password',
				})
			}
		}
	} catch (error) {
		console.log(error)
		throw createError({
			statusCode: 401,
			message: 'Invalid username or password',
		})
	}
}
