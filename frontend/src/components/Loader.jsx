export default function Loader({ message = "Loading..." }) {
	return (
		<div style={{ padding: "12px", border: "1px solid", borderRadius: "8px" }}>
			<strong>{message}</strong>
		</div>
	)
}
