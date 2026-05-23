import Link from "next/link";
import Navbar from "../components/Navbar";
import Contact from "../components/Contact";

export default function Bireysel() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />

      <main className="px-4 py-6 md:px-12 md:py-8 max-w-7xl mx-auto">
        <section className="mb-6 md:mb-8">
          <h2 className="text-lg md:text-xl font-bold mb-3">Bireysel Katılım</h2>
          <p className="text-xs md:text-sm text-gray-200 leading-relaxed max-w-3xl">
            Aktif Bilim'de bireysel katılım, kolektif aklın temelini oluşturur. Her bireyin özgün bakış açısı ve uzmanlık alanı, Türkiye'nin stratejik sorunlarına çözüm üretme sürecimizde değerli bir katkı sunar. Bireysel öğrencilerin ve çalışanların kendi yetenekleri ve ilgi alanları doğrultusunda çözüm ekiplerine katkı sağlaması istenmektedir.
          </p>
        </section>

        <section className="mb-6 md:mb-8">
          <h2 className="text-lg md:text-xl font-bold mb-3 md:mb-4">Bireysel Katılım Türleri</h2>
          <div className="grid md:grid-cols-2 gap-3 md:gap-6">
            <Link href="/bireysel/ogrenci" className="border border-white/30 rounded-lg md:rounded-xl p-3 md:p-6 hover:border-white transition-colors cursor-pointer">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-sm md:text-lg font-bold mb-2 md:mb-2">Öğrenci Birey</h3>
                  <p className="text-gray-200 text-xs md:text-sm mb-2 md:mb-3 leading-relaxed">
                    Üniversite öğrencileri olarak akademik bilgimizi pratik projelere dönüştürerek Türkiye'nin teknoloji ve stratejik kalkınmasına katkı sunuyoruz.
                  </p>
                  <p className="text-gray-200 text-xs">
                    Üniversite Öğrencileri · Staj · Projeler
                  </p>
                </div>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                  <polyline points="15 3 21 3 21 9"></polyline>
                  <line x1="10" y1="14" x2="21" y2="3"></line>
                </svg>
              </div>
            </Link>

            <Link href="/bireysel/profesyonel" className="border border-white/30 rounded-lg md:rounded-xl p-3 md:p-6 hover:border-white transition-colors cursor-pointer">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-sm md:text-lg font-bold mb-2 md:mb-2">Çalışan Birey</h3>
                  <p className="text-gray-200 text-xs md:text-sm mb-2 md:mb-3 leading-relaxed">
                    Profesyoneller ve uzmanlar olarak sektör deneyimimizi kolektif akıl platformuyla birleştirerek stratejik çözümler üretiyoruz.
                  </p>
                  <p className="text-gray-200 text-xs">
                    Profesyoneller · Mentorluk · Danışmanlık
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
          <h2 className="text-lg md:text-xl font-bold mb-3 md:mb-4">Katılım Avantajları</h2>
          <div className="border border-white/30 rounded-lg md:rounded-xl p-3 md:p-6">
            <ul className="text-xs md:text-sm text-gray-200 space-y-2">
              <li>• Stratejik düşünce becerileri gelişimi</li>
              <li>• Milli teknoloji projelerinde yer alma fırsatı</li>
              <li>• Profesyonel ağ ve mentorluk imkanları</li>
              <li>• Kolektif akıl ve disiplinli çalışma kültürü</li>
            </ul>
          </div>
        </section>

        <Contact />
      </main>
    </div>
  );
}