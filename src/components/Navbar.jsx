
const Navbar = () => (
  <nav className="fixed top-0 w-full z-50 bg-darkBg/80 backdrop-blur-md border-b border-white/5 px-10 py-5 flex justify-between items-center">
    <h1 className="text-xl font-bold tracking-tighter">VIPUL KUMAR</h1>
    <div className="hidden md:flex gap-8 text-sm font-medium text-gray-400">
      {['Home', 'About', 'Projects', 'Contact'].map((item) => (
        <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-accentGreen transition-colors">
          {item}
        </a>
      ))}
    </div>
  </nav>
);

export default Navbar;