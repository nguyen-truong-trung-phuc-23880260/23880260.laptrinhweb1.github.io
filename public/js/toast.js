let toastTimer = null
function showToast(type = 'success', message) {
	const id = type === 'success' ? '#toast-success' : '#toast-danger'
	document.querySelector(`${id} .toast-message`).innerHTML = message
	document.querySelector(id).classList.remove('hidden')

	if (toastTimer) {
		clearTimeout(toastTimer)
		toastTimer = null
	}

	toastTimer = setTimeout(() => {
		hideToast(toastTimer)
	}, 3000)
}

function hideToast(type = 'success') {
	if (toastTimer) {
		clearTimeout(toastTimer)
		toastTimer = null
	}
	const id = type === 'success' ? '#toast-success' : '#toast-danger'
	document.querySelector(id).classList.add('hidden')
}

document
	.querySelector('#toast-success button')
	.addEventListener('click', () => hideToast('success'))
document
	.querySelector('#toast-danger button')
	.addEventListener('click', () => hideToast('warning'))
