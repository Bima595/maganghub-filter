export interface ProgramStudi {
  id: string;
  title: string;
}

export interface RefStatusPosisi {
  id_status_posisi: number;
  nama_status_posisi: string;
}

export interface Program {
  id_program: string;
  id_sumber_dana: string | null;
  id_perusahaan: string;
  id_jadwal: string;
}

export interface Perusahaan {
  id_perusahaan: string;
  id_desa: string | null;
  nama_perusahaan: string;
  deskripsi_perusahaan: string | null;
  alamat: string;
  logo: string | null;
  banner: string | null;
  created_at: string;
  updated_at: string;
  kode_kabupaten: string;
  nama_kabupaten: string;
  kode_provinsi: string;
  nama_provinsi: string;
}

export interface Jadwal {
  id_jadwal: string;
  angkatan: string;
  tanggal_batas_pendaftaran: string;
  tanggal_mulai: string;
  tanggal_selesai: string;
  tahun: string;
  tanggal_rencana_mulai: string;
  tanggal_rencana_akhir: string;
  tanggal_seleksi_mulai: string;
  tanggal_seleksi_akhir: string;
  tanggal_usulan_mulai: string;
  tanggal_usulan_akhir: string;
  tanggal_persetujuan_awal: string;
  tanggal_persetujuan_akhir: string;
  tanggal_pendaftaran_awal: string;
  tanggal_pendaftaran_akhir: string;
  tanggal_pengumuman_mulai: string;
  tanggal_pengumuman_akhir: string;
  tanggal_lulus_awal: string;
  tanggal_lulus_akhir: string;
  publish: number;
}

export interface GovernmentAgency {
  government_agency_name: string | null;
}

export interface SubGovernmentAgency {
  sub_government_agency_name: string | null;
}

export interface Vacancy {
  id_posisi: string;
  posisi: string;
  deskripsi_posisi: string;
  syarat_khusus: string | null;
  usia_minimal: number | null;
  usia_maksimal: number | null;
  revisi: string | null;
  id_kondisi_fisik: string | null;
  id_program: string;
  created_at: string;
  updated_at: string;
  kode_kbji: string | null;
  penempatan: string | null;
  id_jenis_kelamin: string | null;
  id_status_posisi: number;
  jumlah_kuota: number;
  jumlah_terdaftar: number;
  program_studi: string;
  jenjang: string;
  ref_status_posisi: RefStatusPosisi;
  program: Program;
  perusahaan: Perusahaan;
  jadwal: Jadwal;
  government_agency: GovernmentAgency;
  sub_government_agency: SubGovernmentAgency;
}

export interface PaginationLink {
  url: string | null;
  label: string;
  active: boolean;
}

export interface Pagination {
  current_page: number;
  first_page_url: string | null;
  from: number;
  last_page: number;
  last_page_url: string | null;
  links: PaginationLink[] | null;
  next_page_url: string | null;
  path: string | null;
  per_page: number;
  prev_page_url: string | null;
  to: number;
  total: number;
}

export interface VacanciesResponse {
  data: Vacancy[];
  meta: {
    pagination: Pagination;
  };
}

export interface RefNegara {
  id_negara: string;
  kode_negara: string;
  nama_negara: string;
}

export interface Province {
  id_propinsi: string;
  id_negara: string;
  kode_propinsi: string;
  nama_propinsi: string;
  ref_negara: RefNegara;
}

export interface ProvincesResponse {
  data: Province[];
  meta: {
    pagination: Pagination;
  };
}

