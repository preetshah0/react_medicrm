export default function PageLoader({ backgroundImage = null, bgClass = "bg-[#f9fbff]" }) {
  if (backgroundImage) {
    return (
      <div
        className="relative min-h-screen w-full bg-cover bg-center bg-no-repeat flex items-center justify-center"
        style={{ backgroundImage: `url(${backgroundImage})` }}
        aria-busy="true"
      >
        <div className="absolute inset-0 bg-white/30 backdrop-blur-sm" />
        <div className="relative z-10 h-11 w-11 animate-spin rounded-full border-4 border-[#0b4da2]/25 border-t-[#0b4da2]" />
      </div>
    );
  }

  return (
    <div
      className={`min-h-screen w-full flex items-center justify-center ${bgClass}`}
      aria-busy="true"
    >
      <div className="h-11 w-11 animate-spin rounded-full border-4 border-[#0b4da2]/25 border-t-[#0b4da2]" />
    </div>
  );
}
