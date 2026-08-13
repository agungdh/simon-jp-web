export interface UserResponse {
	uuid: string;
	username: string;
	name: string | null;
	role: string;
	profile: Pegawai | null;
}

export interface Pegawai {
	uuid: string;
	nip: string;
	nama: string;
	jabatan?: string | null;
	peran?: string | null;
	status: string;
	tipe: string;
	kategori_jabatan?: string | null;
	kategori_kebutuhan_jam_pelatihan?: string | null;
	bidang?: { uuid: string; bidang: string } | null;
	pangkat_golongan?: {
		uuid: string;
		jenjang: string;
		pangkat: string;
		golongan: string;
		ruang: string;
	} | null;
}

export interface PegawaiListItem {
	uuid: string;
	nip: string;
	nama: string;
	jabatan?: string | null;
	status: string;
	bidang?: string | null;
	pangkat_golongan?: string | null;
}

export interface PageResponse<T> {
	data: T[];
	page: number;
	per_page: number;
	total: number;
	last_page: number;
	from: number;
	to: number;
}

export interface Bidang {
	uuid: string;
	bidang: string;
}

export interface PangkatGolongan {
	uuid: string;
	jenjang: string;
	pangkat: string;
	golongan: string;
	ruang: string;
}

export interface JenisPelatihan {
	uuid: string;
	jenis_pelatihan: string;
}

export interface Diklat {
	uuid: string;
	pegawai: { uuid: string; nip: string; nama: string };
	jenis_pelatihan: { uuid: string; jenis_pelatihan: string } | null;
	nomor_surat: string;
	materi_pengembangan: string;
	dari_tanggal_pelaksanaan: string;
	sampai_tanggal_pelaksanaan: string;
	jumlah_jam_pelatihan: number;
	filename?: string | null;
}

export interface Ppm {
	uuid: string;
	pegawai: { uuid: string; nip: string; nama: string };
	nomor_surat: string;
	materi_pengembangan: string;
	tanggal_pelaksanaan: string;
	jumlah_jam_pelatihan: number;
}

export interface Activity {
	uuid: string;
	pegawai: { uuid: string; nip: string; nama: string };
	materi_pengembangan: string;
	tanggal_pelaksanaan: string;
	jumlah_jam: number;
	filename?: string | null;
}

export interface MateriPpm {
	uuid: string;
	nomor_surat?: string | null;
	nama_pemateri?: string | null;
	materi_pengembangan: string;
	tanggal_pelaksanaan: string;
	link_materi?: string | null;
	link_dokumentasi?: string | null;
}

export interface EmployeeDashboard {
	pegawai: { uuid: string; nip: string; nama: string };
	tahun: number;
	kategori: string | null;
	jumlah_minimal: number;
	jumlah_capaian: number;
	detail_capaian: {
		diklat: number;
		ppm: number;
		seminar: number;
		webinar: number;
		lc: number;
	};
	rekapitulasi: {
		triwulan_1: number;
		triwulan_2: number;
		triwulan_3: number;
		triwulan_4: number;
	};
	detail_items: {
		uuid: string;
		tipe: string;
		tanggal: string;
		materi: string;
		jumlah_jam: number;
	}[];
}

export interface AdminSummary {
	pegawai: number;
	diklat: number;
	ppm: number;
	seminar: number;
	webinar: number;
	lc: number;
	lain_lain: number;
}

export interface AdminRekapRow {
	uuid: string;
	nip: string;
	nama: string;
	triwulan_1: number;
	triwulan_2: number;
	triwulan_3: number;
	triwulan_4: number;
	total_jp: number;
}

export interface AdminDetailItem {
	uuid: string;
	tipe: string;
	tanggal: string;
	materi: string;
	jumlah_jam: number;
}
