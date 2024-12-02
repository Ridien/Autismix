export const useAlertStore = defineStore('alerts', {
	state: () => ({
		alert: {
			show: false,
			message: '',
			type: 'success',
			timeout: 5000
		}
	}),
	actions: {
		addAlert(message: string, type: 'success' | 'error' | 'info', timeout: number = 5000) {
			const newAlert = { message, type, timeout, show: true };
			this.alert = {
				...newAlert
			}
		},
	}
});
