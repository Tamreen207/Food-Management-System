const links = [
	{ label: "Home", href: "/" },
	{ label: "Menu", href: "/menu" },
	{ label: "Orders", href: "/orders" },
	{ label: "Profile", href: "/profile" },
	{ label: "Admin", href: "/admin" },
]

export default function Sidebar() {
	return (
		<aside style={{ border: "1px solid", borderRadius: "10px", padding: "12px" }}>
			<h3 style={{ marginTop: 0 }}>Navigation</h3>
			<ul style={{ margin: 0, paddingLeft: "18px", display: "grid", gap: "8px" }}>
				{links.map((link) => (
					<li key={link.href}>
						<a href={link.href}>{link.label}</a>
					</li>
				))}
			</ul>
		</aside>
	)
}
