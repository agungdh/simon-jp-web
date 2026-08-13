export type FieldType = "text" | "number" | "date" | "select" | "file";

export interface FieldDef {
	name: string;
	label: string;
	type: FieldType;
	required?: boolean;
	options?: { value: string; text: string }[];
	placeholder?: string;
	half?: boolean;
}

export interface ColumnDef {
	key: string;
	label: string;
	format?: "date" | "number";
}

export interface ModuleConfig {
	endpoint: string;
	label: string;
	adminWrite?: boolean;
	hasFile?: boolean;
	columns: ColumnDef[];
	fields: FieldDef[];
}

export const moduleConfigs: Record<string, ModuleConfig> = {
	diklat: {
		endpoint: "/api/diklat",
		label: "Diklat",
		adminWrite: true,
		hasFile: true,
		columns: [
			{ key: "pegawai.nama", label: "Nama" },
			{ key: "nomor_surat", label: "Nomor Surat" },
			{ key: "materi_pengembangan", label: "Materi Pengembangan" },
			{ key: "dari_tanggal_pelaksanaan", label: "Dari Tanggal", format: "date" },
			{ key: "sampai_tanggal_pelaksanaan", label: "Sampai Tanggal", format: "date" },
			{ key: "jenis_pelatihan.jenis_pelatihan", label: "Jenis Pelatihan" },
			{ key: "jumlah_jam_pelatihan", label: "Jam" },
			{ key: "filename", label: "Berkas" },
		],
		fields: [
			{ name: "pegawai_uuid", label: "Pegawai", type: "select", required: true, half: true },
			{ name: "jenis_pelatihan_uuid", label: "Jenis Pelatihan", type: "select", required: true, half: true },
			{ name: "nomor_surat", label: "Nomor Surat", type: "text", required: true, half: true },
			{ name: "jumlah_jam_pelatihan", label: "Jumlah Jam Pelatihan", type: "number", required: true, half: true },
			{ name: "dari_tanggal_pelaksanaan", label: "Dari Tanggal", type: "date", required: true, half: true },
			{ name: "sampai_tanggal_pelaksanaan", label: "Sampai Tanggal", type: "date", required: true, half: true },
			{ name: "materi_pengembangan", label: "Materi Pengembangan", type: "text", required: true },
			{ name: "filename", label: "Berkas", type: "file" },
		],
	},
	ppm: {
		endpoint: "/api/ppm",
		label: "PPM",
		adminWrite: true,
		columns: [
			{ key: "pegawai.nama", label: "Nama" },
			{ key: "nomor_surat", label: "Nomor Surat" },
			{ key: "materi_pengembangan", label: "Materi Pengembangan" },
			{ key: "tanggal_pelaksanaan", label: "Tanggal", format: "date" },
			{ key: "jumlah_jam_pelatihan", label: "Jam" },
		],
		fields: [
			{ name: "pegawai_uuid", label: "Pegawai", type: "select", required: true, half: true },
			{ name: "nomor_surat", label: "Nomor Surat", type: "text", required: true, half: true },
			{ name: "materi_pengembangan", label: "Materi Pengembangan", type: "text", required: true },
			{ name: "tanggal_pelaksanaan", label: "Tanggal Pelaksanaan", type: "date", required: true, half: true },
			{ name: "jumlah_jam_pelatihan", label: "Jumlah Jam Pelatihan", type: "number", required: true, half: true },
		],
	},
	materi_ppm: {
		endpoint: "/api/materi-ppm",
		label: "Materi PPM",
		adminWrite: true,
		columns: [
			{ key: "nomor_surat", label: "Nomor Surat" },
			{ key: "nama_pemateri", label: "Nama Pemateri" },
			{ key: "materi_pengembangan", label: "Materi Pengembangan" },
			{ key: "tanggal_pelaksanaan", label: "Tanggal", format: "date" },
			{ key: "link_materi", label: "Link Materi" },
			{ key: "link_dokumentasi", label: "Link Dokumentasi" },
		],
		fields: [
			{ name: "nomor_surat", label: "Nomor Surat", type: "text", half: true },
			{ name: "nama_pemateri", label: "Nama Pemateri", type: "text", half: true },
			{ name: "materi_pengembangan", label: "Materi Pengembangan", type: "text", required: true },
			{ name: "tanggal_pelaksanaan", label: "Tanggal Pelaksanaan", type: "date", required: true, half: true },
			{ name: "link_materi", label: "Link Materi", type: "text", half: true },
			{ name: "link_dokumentasi", label: "Link Dokumentasi", type: "text" },
		],
	},
	seminar: {
		endpoint: "/api/seminar",
		label: "Seminar",
		hasFile: true,
		columns: [
			{ key: "pegawai.nama", label: "Nama" },
			{ key: "materi_pengembangan", label: "Materi Pengembangan" },
			{ key: "tanggal_pelaksanaan", label: "Tanggal", format: "date" },
			{ key: "jumlah_jam", label: "Jam" },
			{ key: "filename", label: "Berkas" },
		],
		fields: [
			{ name: "materi_pengembangan", label: "Materi Pengembangan", type: "text", required: true },
			{ name: "tanggal_pelaksanaan", label: "Tanggal Pelaksanaan", type: "date", required: true, half: true },
			{ name: "jumlah_jam", label: "Jumlah Jam", type: "number", required: true, half: true },
			{ name: "filename", label: "Berkas", type: "file" },
		],
	},
	webinar: {
		endpoint: "/api/webinar",
		label: "Webinar",
		hasFile: true,
		columns: [
			{ key: "pegawai.nama", label: "Nama" },
			{ key: "materi_pengembangan", label: "Materi Pengembangan" },
			{ key: "tanggal_pelaksanaan", label: "Tanggal", format: "date" },
			{ key: "jumlah_jam", label: "Jam" },
			{ key: "filename", label: "Berkas" },
		],
		fields: [
			{ name: "materi_pengembangan", label: "Materi Pengembangan", type: "text", required: true },
			{ name: "tanggal_pelaksanaan", label: "Tanggal Pelaksanaan", type: "date", required: true, half: true },
			{ name: "jumlah_jam", label: "Jumlah Jam", type: "number", required: true, half: true },
			{ name: "filename", label: "Berkas", type: "file" },
		],
	},
	lc: {
		endpoint: "/api/lc",
		label: "LC",
		hasFile: true,
		columns: [
			{ key: "pegawai.nama", label: "Nama" },
			{ key: "materi_pengembangan", label: "Materi Pengembangan" },
			{ key: "tanggal_pelaksanaan", label: "Tanggal", format: "date" },
			{ key: "jumlah_jam", label: "Jam" },
			{ key: "filename", label: "Berkas" },
		],
		fields: [
			{ name: "materi_pengembangan", label: "Materi Pengembangan", type: "text", required: true },
			{ name: "tanggal_pelaksanaan", label: "Tanggal Pelaksanaan", type: "date", required: true, half: true },
			{ name: "jumlah_jam", label: "Jumlah Jam", type: "number", required: true, half: true },
			{ name: "filename", label: "Berkas", type: "file" },
		],
	},
	belajar_mandiri: {
		endpoint: "/api/belajar-mandiri",
		label: "Belajar Mandiri",
		hasFile: true,
		columns: [
			{ key: "pegawai.nama", label: "Nama" },
			{ key: "materi_pengembangan", label: "Materi Pengembangan" },
			{ key: "tanggal_pelaksanaan", label: "Tanggal", format: "date" },
			{ key: "jumlah_jam", label: "Jam" },
			{ key: "filename", label: "Berkas" },
		],
		fields: [
			{ name: "materi_pengembangan", label: "Materi Pengembangan", type: "text", required: true },
			{ name: "tanggal_pelaksanaan", label: "Tanggal Pelaksanaan", type: "date", required: true, half: true },
			{ name: "jumlah_jam", label: "Jumlah Jam", type: "number", required: true, half: true },
			{ name: "filename", label: "Berkas", type: "file" },
		],
	},
	mentoring: {
		endpoint: "/api/mentoring",
		label: "Mentoring",
		hasFile: true,
		columns: [
			{ key: "pegawai.nama", label: "Nama" },
			{ key: "materi_pengembangan", label: "Materi Pengembangan" },
			{ key: "tanggal_pelaksanaan", label: "Tanggal", format: "date" },
			{ key: "jumlah_jam", label: "Jam" },
			{ key: "filename", label: "Berkas" },
		],
		fields: [
			{ name: "materi_pengembangan", label: "Materi Pengembangan", type: "text", required: true },
			{ name: "tanggal_pelaksanaan", label: "Tanggal Pelaksanaan", type: "date", required: true, half: true },
			{ name: "jumlah_jam", label: "Jumlah Jam", type: "number", required: true, half: true },
			{ name: "filename", label: "Berkas", type: "file" },
		],
	},
	coaching: {
		endpoint: "/api/coaching",
		label: "Coaching",
		hasFile: true,
		columns: [
			{ key: "pegawai.nama", label: "Nama" },
			{ key: "materi_pengembangan", label: "Materi Pengembangan" },
			{ key: "tanggal_pelaksanaan", label: "Tanggal", format: "date" },
			{ key: "jumlah_jam", label: "Jam" },
			{ key: "filename", label: "Berkas" },
		],
		fields: [
			{ name: "materi_pengembangan", label: "Materi Pengembangan", type: "text", required: true },
			{ name: "tanggal_pelaksanaan", label: "Tanggal Pelaksanaan", type: "date", required: true, half: true },
			{ name: "jumlah_jam", label: "Jumlah Jam", type: "number", required: true, half: true },
			{ name: "filename", label: "Berkas", type: "file" },
		],
	},
	workshop: {
		endpoint: "/api/workshop",
		label: "Workshop",
		hasFile: true,
		columns: [
			{ key: "pegawai.nama", label: "Nama" },
			{ key: "materi_pengembangan", label: "Materi Pengembangan" },
			{ key: "tanggal_pelaksanaan", label: "Tanggal", format: "date" },
			{ key: "jumlah_jam", label: "Jam" },
			{ key: "filename", label: "Berkas" },
		],
		fields: [
			{ name: "materi_pengembangan", label: "Materi Pengembangan", type: "text", required: true },
			{ name: "tanggal_pelaksanaan", label: "Tanggal Pelaksanaan", type: "date", required: true, half: true },
			{ name: "jumlah_jam", label: "Jumlah Jam", type: "number", required: true, half: true },
			{ name: "filename", label: "Berkas", type: "file" },
		],
	},
};
