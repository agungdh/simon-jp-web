export function formatDate(value: string | null | undefined): string {
	if (!value) return "";
	const d = new Date(value);
	if (Number.isNaN(d.getTime())) return "";
	const dd = String(d.getDate()).padStart(2, "0");
	const mm = String(d.getMonth() + 1).padStart(2, "0");
	const yyyy = d.getFullYear();
	return `${dd}-${mm}-${yyyy}`;
}

export function formatDateInput(value: string | null | undefined): string {
	if (!value) return "";
	const d = new Date(value);
	if (Number.isNaN(d.getTime())) return "";
	return d.toISOString().slice(0, 10);
}

export function downloadBlob(url: string, fallbackName: string) {
	const a = document.createElement("a");
	a.href = url;
	a.download = fallbackName;
	document.body.appendChild(a);
	a.click();
	a.remove();
}
