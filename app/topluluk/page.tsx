import Navbar from "../components/Navbar";
import Contact from "../components/Contact";

export default function Topluluk() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />

      <main className="px-4 py-6 md:px-12 md:py-8 max-w-7xl mx-auto">
        <section className="mb-6 md:mb-8">
          <h2 className="text-lg md:text-xl font-bold mb-3">Topluluklar Hakkında</h2>
          <p className="text-xs md:text-sm text-gray-200 leading-relaxed max-w-3xl">
            Aktif Bilim toplulukları, mühendislikten sanata, tıptan sosyolojiye kadar her alanda yerli ve milli bir zekayı kolektif bir disipline dönüştürmek amacıyla kurulmuş platformlardır. Biz, vaktimizi sorunları tekrar ederek tüketmiyor; enerjimizi bu sorunları kökünden söküp atacak stratejik çözümler üretmeye harcıyoruz.
          </p>
        </section>

        <section className="mb-6 md:mb-8">
          <h2 className="text-lg md:text-xl font-bold mb-3 md:mb-4">Topluluk Türleri</h2>
          <div className="grid md:grid-cols-2 gap-3 md:gap-6">
            <div className="border border-white/30 rounded-lg md:rounded-xl p-3 md:p-6">
              <h3 className="text-sm md:text-lg font-bold mb-2 md:mb-2">Üniversite Toplulukları</h3>
              <p className="text-gray-200 text-xs md:text-sm mb-2 md:mb-3 leading-relaxed">
                Türkiye'nin önde gelen üniversitelerinde kurulan stratejik akıl ve teknoloji toplulukları. Genç zihinleri milli teknoloji üretimi için bir araya getiriyoruz.
              </p>
              <p className="text-gray-200 text-xs">
                5 Üniversite · 1000+ Üye · Aktif Projeler
              </p>
            </div>

            <div className="border border-white/30 rounded-lg md:rounded-xl p-3 md:p-6">
              <h3 className="text-sm md:text-lg font-bold mb-2 md:mb-2">Özel Topluluklar</h3>
              <p className="text-gray-200 text-xs md:text-sm mb-2 md:mb-3 leading-relaxed">
                Profesyoneller, uzmanlar ve sektör liderlerinin katılımıyla özel alanlarda stratejik çözümler üreten ihtisas toplulukları.
              </p>
              <p className="text-gray-200 text-xs">
                Sektör Odaklı · Uzman Ağı · Projeler
              </p>
            </div>
          </div>
        </section>

        <Contact />
      </main>
    </div>
  );
}