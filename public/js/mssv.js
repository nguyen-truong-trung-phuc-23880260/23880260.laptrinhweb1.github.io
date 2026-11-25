const SUPABASE_URL = 'https://toguppkilzejlrndegpu.supabase.co'
const SUPABASE_ANON_KEY = 'sb_publishable_vh9d9mH5niRIR4VdtMYA6A_3G7lMcyg'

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
