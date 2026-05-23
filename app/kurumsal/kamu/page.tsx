import Link from "next/link";
import Navbar from "../../components/Navbar";
import Contact from "../../components/Contact";

export default function Kamu() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />

      <main className="px-4 py-6 md:px-12 md:py-8 max-w-7xl mx-auto">
        <section className="mb-6 md:mb-8">
          <h2 className="text-lg md:text-xl font-bold mb-3">Kamu Kurumu</h2>
          <p className="text-xs md:text-sm text-gray-200 leading-relaxed max-w-3xl">
            Kamu kurumları ile ulusal sorunlara çözüm üreten projeler geliştirin ve toplumsal fayda sağlayın.
            Devlet kurumları ile iş birliği yaparak stratejik projelerde yer alın.
          </p>
        </section>

        <section className="mb-6 md:mb-8">
          <h2 className="text-lg md:text-xl font-bold mb-3 md:mb-4">Kamu İş Birliği Alanları</h2>
          <div className="grid md:grid-cols-2 gap-3 md:gap-6">
            <div className="border border-white/30 rounded-lg md:rounded-xl p-3 md:p-6">
              <h3 className="text-sm md:text-lg font-bold mb-2 md:mb-2">Ulusal Projeler</h3>
              <p className="text-gray-200 text-xs md:text-sm mb-2 md:mb-3 leading-relaxed">
                Milli teknoloji hamlesi kapsamında stratejik projeler geliştirin.
              </p>
              <p className="text-gray-200 text-xs">
                Stratejik Projeler - Ulusal Kalkınma
              </p>
            </div>

            <div className="border border-white/30 rounded-lg md:rounded-xl p-3 md:p-6">
              <h3 className="text-sm md:text-lg font-bold mb-2 md:mb-2">Toplumsal Fayda</h3>
              <p className="text-gray-200 text-xs md:text-sm mb-2 md:mb-3 leading-relaxed">
                Toplumsal sorunlara yenilikçi çözümler üreten projeler geliştirin.
              </p>
              <p className="text-gray-200 text-xs">
                Sosyal Etki - Toplumsal Kalkınma
              </p>
            </div>
          </div>
        </section>

        <Contact />
      </main>
    </div>
  );
}
