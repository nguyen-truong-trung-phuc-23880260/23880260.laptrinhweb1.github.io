const SUPABASE_URL = ''
const SUPABASE_ANON_KEY = ''

const { createClient } = supabase
const supabaseClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)

function renderView(templateId, viewId, data) {
	console.log(`${templateId}`)
	let source = document.getElementById(`${templateId}`).innerHTML
	let template = Handlebars.compile(source)
	document.getElementById(`${viewId}`).innerHTML = template({
		data,
	})
}

function handleLogoutButton() {
	document.querySelectorAll('.logout-btn').forEach((btn) => {
		btn.onclick = async () => {
			try {
				await supabaseLogout()
			} catch (error) {
				alert(`Logout Error: ${error.message}`)
			}
		}
	})
}

;(async function initPage() {
	handleLogoutButton()
})()
