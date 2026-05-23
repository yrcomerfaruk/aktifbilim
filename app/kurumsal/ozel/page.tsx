import Link from "next/link";
import Navbar from "../../components/Navbar";
import Contact from "../../components/Contact";

export default function Ozel() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />

      <main className="px-4 py-6 md:px-12 md:py-8 max-w-7xl mx-auto">
        <section className="mb-6 md:mb-8">
          <h2 className="text-lg md:text-xl font-bold mb-3">Özel Şirket</h2>
          <p className="text-xs md:text-sm text-gray-200 leading-relaxed max-w-3xl">
            Özel sektör şirketleri olarak topluluğumuzla iş birliği yapın, projeler sponsor olun ve yetenek havuzuna erişin.
            Şirketinizin inovasyon kapasitesini artırın.
          </p>
        </section>

        <section className="mb-6 md:mb-8">
          <h2 className="text-lg md:text-xl font-bold mb-3 md:mb-4">Özel Şirket İş Birliği Alanları</h2>
          <div className="grid md:grid-cols-2 gap-3 md:gap-6">
            <div className="border border-white/30 rounded-lg md:rounded-xl p-3 md:p-6">
              <h3 className="text-sm md:text-lg font-bold mb-2 md:mb-2">Yetenek Erişimi</h3>
              <p className="text-gray-200 text-xs md:text-sm mb-2 md:mb-3 leading-relaxed">
                Türkiye'nin en yetenekli öğrencilerine erken erişim sağlayın.
              </p>
              <p className="text-gray-200 text-xs">
                İşe Alım - Staj - Yetenek Havuzu
              </p>
            </div>

            <div className="border border-white/30 rounded-lg md:rounded-xl p-3 md:p-6">
              <h3 className="text-sm md:text-lg font-bold mb-2 md:mb-2">Sponsorluk</h3>
              <p className="text-gray-200 text-xs md:text-sm mb-2 md:mb-3 leading-relaxed">
                Projeler sponsor olun ve marka görünürlüğünüzü artırın.
              </p>
              <p className="text-gray-200 text-xs">
                Marka Görünürlüğü - Proje Sponsorluğu
              </p>
            </div>
          </div>
        </section>

        <Contact />
      </main>
    </div>
  );
}
