export default defineNuxtPlugin(() => {
    addRouteMiddleware('auth', (to, from) => {
        if(to.path === '/' || process.client){
            return;
        }
        const authToken = useCookie('authToken');
        const isLoggedIn = ref(false);

        if (authToken.value) {
            try {
                const decodedToken = JSON.parse(Buffer.from(authToken.value.split('.')[1], 'base64').toString());
                if (decodedToken && decodedToken.permissions && (decodedToken.permissions.includes('admin') || decodedToken.permissions.includes('coordinator'))) {
                    isLoggedIn.value = true;
                }
            } catch (error) {
                console.error('Error decoding JWT:', error);
            }
        }
        if (!isLoggedIn.value) {
            return navigateTo('/');
        }

    }, { global: true })
})