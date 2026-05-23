import Link from "next/link";
import Navbar from "../../components/Navbar";
import Contact from "../../components/Contact";

export default function Profesyonel() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />

      <main className="px-4 py-6 md:px-12 md:py-8 max-w-7xl mx-auto">
        <section className="mb-6 md:mb-8">
          <h2 className="text-lg md:text-xl font-bold mb-3">Profesyonel Birey</h2>
          <p className="text-xs md:text-sm text-gray-200 leading-relaxed max-w-3xl">
            Sektör deneyiminizi paylaşın, öğrencilere mentorluk yapın ve yenilikçi projelerde yer alın.
            Profesyonel ağınızı genişletin ve bilgi paylaşımında bulunun.
          </p>
        </section>

        <section className="mb-6 md:mb-8">
          <h2 className="text-lg md:text-xl font-bold mb-3 md:mb-4">Profesyonel Fırsatları</h2>
          <div className="grid md:grid-cols-2 gap-3 md:gap-6">
            <div className="border border-white/30 rounded-lg md:rounded-xl p-3 md:p-6">
              <h3 className="text-sm md:text-lg font-bold mb-2 md:mb-2">Mentorluk</h3>
              <p className="text-gray-200 text-xs md:text-sm mb-2 md:mb-3 leading-relaxed">
                Öğrencilere mentorluk yaparak deneyiminizi paylaşın.
              </p>
              <p className="text-gray-200 text-xs">
                Mentorluk - Deneyim Paylaşımı - Rehberlik
              </p>
            </div>

            <div className="border border-white/30 rounded-lg md:rounded-xl p-3 md:p-6">
              <h3 className="text-sm md:text-lg font-bold mb-2 md:mb-2">Danışmanlık</h3>
              <p className="text-gray-200 text-xs md:text-sm mb-2 md:mb-3 leading-relaxed">
                Projelerde danışman olarak yer alın ve stratejik rehberlik sağlayın.
              </p>
              <p className="text-gray-200 text-xs">
                Danışmanlık - Stratejik Rehberlik - Uzmanlık
              </p>
            </div>
          </div>
        </section>

        <Contact />
      </main>
    </div>
  );
}
