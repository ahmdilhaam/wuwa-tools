import { calc_id } from './dict/calc.id.ts';
import { library_id } from './dict/library.id.ts';
import { echo_id } from './dict/echo.id.ts';
// Indonesian dictionary: source of truth for the structure. en.ts must follow the same shape.
export const id = {
	calc: calc_id,
	library: library_id,
	echo: echo_id,
	layout: {
		skip: 'Lewati ke konten',
		brandLabel: 'WuWa Tools, beranda',
		navLabel: 'Navigasi utama',
		language: 'Bahasa',
		nav: {
			calculator: 'Kalkulator',
			characters: 'Resonator',
			echoSets: 'Echo set',
			echoScorer: 'Penilai echo',
			weapons: 'Senjata',
			mechanics: 'Mekanik'
		},
		footer: {
			dataFrom: 'Data game dari',
			disclaimer: 'Proyek penggemar, tidak berafiliasi dengan Kuro Games.'
		},
		error: {
			pageTitle: 'Error {status} — WuWa Tools',
			notFoundTitle: 'Halaman tidak ditemukan',
			notFoundText: 'Alamat yang kamu buka tidak ada atau sudah dipindahkan.',
			title: 'Terjadi kesalahan',
			text: 'Halaman gagal dimuat. Coba muat ulang; kalau masih gagal, kembali ke beranda.',
			home: 'Ke beranda',
			reload: 'Muat ulang'
		}
	},
	characters: {
		count: '{count} resonator'
	},
	home: {
		title: 'Hitung damage, cek build.',
		lede: 'Kalkulator damage Wuthering Waves dan pustaka resonator, echo set, senjata, serta mekanik, dalam Bahasa Indonesia.',
		rosterHeading: 'Daftar resonator',
		searchLabel: 'Cari resonator',
		searchPlaceholder: 'Cari resonator',
		noResults: 'Tidak ada resonator bernama "{query}".',
		calc: {
			title: 'Kalkulator damage',
			text: 'Pilih resonator dan skill, isi stat dari halaman atribut, lalu lihat damage per hit terhadap musuh pilihanmu.',
			open: 'Buka kalkulator'
		},
		library: {
			title: 'Pustaka',
			echoSets: '{count} set Sonata dengan bonus 2pc, 3pc, dan 5pc.',
			weapons: '{count} senjata dengan ATK, stat sekunder, dan pasif R1 sampai R5.',
			mechanics: 'Aturan umum build, prioritas forte, dan rentang roll substat.'
		},
		updated: 'Data game diperbarui {date}.'
	}
};

// Dictionary structure type: all leaves are strings.
export type Dict = typeof id;
