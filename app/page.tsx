import Navbar from "./components/Navbar";
import Contact from "./components/Contact";

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />

      <main className="px-4 py-6 md:px-12 md:py-8 max-w-7xl mx-auto">
        <section className="mb-6 md:mb-8">
          <h2 className="text-lg md:text-xl font-bold mb-3">Biz Kimiz?</h2>
          <p className="text-xs md:text-sm text-gray-200 leading-relaxed max-w-3xl">
            Aktif Bilim, sadece sorunların konuşulduğu, karanlığın betimlendiği bir kürsü değildir. Biz, o karanlığa bir mum yakmak için mühendislikten sanata, tıptan sosyolojiye kadar her alanda yerli ve milli bir zekayı kolektif bir disipline dönüştürmek amacıyla kurulmuş bir platformuz. Bizim milliyetçiliğimiz; vatanını en çok sevenin, görevini en iyi yapan olduğu bilincine dayanır. Bu yüzden vaktimizi sorunları tekrar ederek tüketmiyor; enerjimizi bu sorunları kökünden söküp atacak stratejik çözümler üretmeye harcıyoruz.
          </p>
        </section>

        <section className="mb-6 md:mb-8">
          <h2 className="text-lg md:text-xl font-bold mb-3 md:mb-4">Güncel Sorunlar</h2>
          <div className="grid md:grid-cols-3 gap-3 md:gap-6">
            <div className="border border-white/30 rounded-lg md:rounded-xl p-3 md:p-6">
              <h3 className="text-sm md:text-lg font-bold mb-2 md:mb-2">Teknoloji Bağımlılığı</h3>
              <p className="text-gray-200 text-xs md:text-sm mb-2 md:mb-3 leading-relaxed">
                Dış teknoloji şirketlerine olan bağımlılığımız, milli güvenlik ve ekonomik egemenlik üzerinde ciddi riskler oluşturuyor.
              </p>
            </div>

            <div className="border border-white/30 rounded-lg md:rounded-xl p-3 md:p-6">
              <h3 className="text-sm md:text-lg font-bold mb-2 md:mb-2">Beyin Göçü</h3>
              <p className="text-gray-200 text-xs md:text-sm mb-2 md:mb-3 leading-relaxed">
                Yetişmiş insan kaynağımızın yurt dışına gitmesi, ülkenin stratejik kapasitesini zayıflatıyor.
              </p>
            </div>

            <div className="border border-white/30 rounded-lg md:rounded-xl p-3 md:p-6">
              <h3 className="text-sm md:text-lg font-bold mb-2 md:mb-2">Eğitim Sistemi</h3>
              <p className="text-gray-200 text-xs md:text-sm mb-2 md:mb-3 leading-relaxed">
                Mevcut eğitim müfredatımız, çağın gerekleri ve stratejik düşünce becerileriyle uyumlu değil.
              </p>
            </div>
          </div>
        </section>

        <Contact />
      </main>
    </div>
  );
}
