export default function Contact() {
  return (
    <section className="mt-8 md:mt-12">
      <h2 className="text-lg md:text-xl font-bold mb-4">İletişim</h2>
      <div className="flex gap-2 md:gap-3">
        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-white text-xs md:text-sm">
          Instagram
        </a>
        <a href="https://x.com" target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-white text-xs md:text-sm">
          X
        </a>
        <a href="https://nsosyal.com" target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-white text-xs md:text-sm">
          NSosyal
        </a>
        <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-white text-xs md:text-sm">
          GitHub
        </a>
        <a href="mailto:info@aktifbilim.com" className="text-white/70 hover:text-white text-xs md:text-sm">
          Mail
        </a>
      </div>
    </section>
  );
}
