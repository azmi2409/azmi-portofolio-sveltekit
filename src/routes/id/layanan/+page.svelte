<script lang="ts">
	import ServicePage from '#lib/components/ServicePage.svelte';
</script>

<ServicePage
	lang="id"
	name="Konsultasi AI dan otomasi"
	description="Saya membantu tim di Indonesia mengotomatiskan laporan dan tindak lanjut pelanggan. Kita uji satu alur kerja dulu, lalu bandingkan hasilnya dengan cara lama."
>
	<section class="editorial">
		<h2>Mulai dari mana?</h2>
		<div>
			<p>
				Ambil contoh laporan penjualan mingguan. Staf menyalin angka dari lembar kerja, mengecek
				pesanan yang belum tercatat, lalu menulis ringkasan. Program biasa bisa mencocokkan angka.
				Agen AI bisa menyusun draf ringkasan. Kalau ada selisih, staf yang memahami transaksi tetap
				perlu memeriksanya sebelum laporan dikirim.
			</p>
			<p>
				Saya <a class="inline" href="/about" hreflang="en">Azmi Muwahid</a>, pengembang perangkat
				lunak di Bogor dan pendiri
				<a class="inline" href="/projects/kilatbot" hreflang="en">KilatBot</a>. Di sana, saya
				membedakan tugas yang bisa dijalankan otomatis sesuai jadwal dari tindakan yang perlu
				persetujuan pemilik usaha.
			</p>
		</div>
	</section>
	<section class="editorial">
		<h2>Apa yang tim Anda dapatkan?</h2>
		<div>
			<p>
				Kita telusuri satu pekerjaan dari awal sampai disetujui. Saya petakan siapa yang mengerjakan
				tiap tahap, data yang perlu diakses, serta hal yang bisa keliru. Dari situ, saya sarankan
				bagian mana yang layak diotomatisasi dan mana yang sebaiknya tetap ditangani staf.
			</p>
			<p>
				Pada tahap uji coba, saya hubungkan aplikasi yang Anda gunakan dan jalankan alur baru
				berdampingan dengan cara lama. Kita bandingkan waktu pengerjaan, jumlah koreksi, dan biaya
				operasional. Tim Anda mendapat skenario pengujian, panduan penggunaan, dan petunjuk untuk
				kembali ke cara lama.
			</p>
		</div>
	</section>
	<section class="editorial">
		<h2>Haruskah memakai agen AI?</h2>
		<p>
			Kalau aturannya tetap, tugas terjadwal di Rails bisa lebih murah dan mudah diperiksa. Untuk
			pekerjaan yang perlu menafsirkan teks atau memilih alat, saya bisa menghubungkan model AI ke
			fungsi tertentu melalui Model Context Protocol (MCP). Lihat contoh pengolahan video di <a
				class="inline"
				href="/projects/ai-clipper-video"
				hreflang="en"
			>
				AIClipper
			</a>
			atau baca
			<a class="inline" href="/blog/ruby-ai-agents" hreflang="en">
				perbandingan kerangka kerja agen AI di Ruby
			</a> (bahasa Inggris).
		</p>
	</section>
	<section class="editorial">
		<h2>Apa yang perlu dikirim?</h2>
		<p>
			Ceritakan pekerjaan yang ingin Anda perbaiki, seberapa sering dilakukan, aplikasi yang
			dipakai, dan dampaknya jika terjadi kesalahan. Cukup gunakan contoh rekaan. Jangan kirim data
			pelanggan, kata sandi, atau kunci API.
		</p>
	</section>
</ServicePage>
