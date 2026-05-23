import Link from "next/link";
import Navbar from "../components/Navbar";
import Contact from "../components/Contact";

export default function Kurumsal() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />

      <main className="px-4 py-6 md:px-12 md:py-8 max-w-7xl mx-auto">
        <section className="mb-6 md:mb-8">
          <h2 className="text-lg md:text-xl font-bold mb-3">Kurumsal İş Birlikleri</h2>
          <p className="text-xs md:text-sm text-gray-200 leading-relaxed max-w-3xl">
            Aktif Bilim, kamu ve özel kurumlarla stratejik ortaklıklar kurarak Türkiye'nin milli teknoloji ve bağımsızlık hedeflerine katkı sunuyoruz. Kamu kurumları (belediyeler, bakanlıklar vb.) ve özel kurumlar (şirketler, vakıflar, dernekler vb.) yapılan çalışmalara finans, çalışma ortamı, mentörlük, fikir alışverişi ve ortak sorun çözme sağlaması istenmektedir.
          </p>
        </section>

        <section className="mb-6 md:mb-8">
          <h2 className="text-lg md:text-xl font-bold mb-3 md:mb-4">Kurum Türleri</h2>
          <div className="grid md:grid-cols-2 gap-3 md:gap-6">
            <Link href="/kurumsal/ozel" className="border border-white/30 rounded-lg md:rounded-xl p-3 md:p-6 hover:border-white transition-colors cursor-pointer">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-sm md:text-lg font-bold mb-2 md:mb-2">Özel Kurumlar</h3>
                  <p className="text-gray-200 text-xs md:text-sm mb-2 md:mb-3 leading-relaxed">
                    Özel sektör firmaları, sanayi kuruluşları ve teknoloji şirketleri ile yenilikçi çözümler ve yerli üretim projeleri geliştiriyoruz.
                  </p>
                  <p className="text-gray-200 text-xs">
                    Teknoloji Transferi · Ar-Ge · Yenilikçi Projeler
                  </p>
                </div>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                  <polyline points="15 3 21 3 21 9"></polyline>
                  <line x1="10" y1="14" x2="21" y2="3"></line>
                </svg>
              </div>
            </Link>

            <Link href="/kurumsal/kamu" className="border border-white/30 rounded-lg md:rounded-xl p-3 md:p-6 hover:border-white transition-colors cursor-pointer">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-sm md:text-lg font-bold mb-2 md:mb-2">Kamu Kurumları</h3>
                  <p className="text-gray-200 text-xs md:text-sm mb-2 md:mb-3 leading-relaxed">
                    Devlet kurumları, belediyeler ve kamu iktisadi teşebbüsleri ile milli teknoloji üretimi ve stratejik projelerde iş birlikleri yapıyoruz.
                  </p>
                  <p className="text-gray-200 text-xs">
                    Stratejik Ortaklık · Kamu Projeleri · Milli Güvenlik
                  </p>
                </div>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                  <polyline points="15 3 21 3 21 9"></polyline>
                  <line x1="10" y1="14" x2="21" y2="3"></line>
                </svg>
              </div>
            </Link>
          </div>
        </section>

        <section className="mb-6 md:mb-8">
          <h2 className="text-lg md:text-xl font-bold mb-3 md:mb-4">İş Birlikleri Avantajları</h2>
          <div className="border border-white/30 rounded-lg md:rounded-xl p-3 md:p-6">
            <ul className="text-xs md:text-sm text-gray-200 space-y-2">
              <li>• Stratejik danışmanlık ve proje yönetimi desteği</li>
              <li>• Genç yetenek havuzuna erişim imkanı</li>
              <li>• Milli teknoloji ve yenilik kültürü yayımı</li>
              <li>• Akademik ve endüstriyel iş birlikleri koordinasyonu</li>
            </ul>
          </div>
        </section>

        <Contact />
      </main>
    </div>
  );
}