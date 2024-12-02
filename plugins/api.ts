
export default defineNuxtPlugin((nuxtApp) => {
    
    const api = $fetch.create({
        onRequest({ request, options, error }) {
            if (useCookie('authToken').value) {
                // note that this relies on ofetch >= 1.4.0 - you may need to refresh your lockfile
                options.headers.set('Authorization', `Bearer ${useCookie('authToken').value}`)
            }
        },
        async onResponseError({ response }) {
            if (response.status === 401) {
                await nuxtApp.runWithContext(() => navigateTo('/'))
            }
        }
    })
    return {
        provide: {
            api
        }
    }
})
