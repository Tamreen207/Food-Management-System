import Navbar from "../components/Navbar"
import Sidebar from "../components/Sidebar"

export default function Dashboard() {
	return (
		<div style={{ padding: "16px", display: "grid", gap: "12px" }}>
			<Navbar />
			<div style={{ display: "grid", gridTemplateColumns: "240px 1fr", gap: "12px" }}>
				<Sidebar />
				<section style={{ border: "1px solid", borderRadius: "10px", padding: "12px" }}>
					<h2 style={{ marginTop: 0 }}>Dashboard</h2>
					<p>Use the Next.js pages for the active application experience.</p>
				</section>
			</div>
		</div>
	)
}
