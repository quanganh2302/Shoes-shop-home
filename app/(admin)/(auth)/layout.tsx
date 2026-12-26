export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="flex min-h-screen items-center justify-center bg-[#080a12] px-4 py-10"
      style={{
        backgroundImage: "linear-gradient(rgba(208,217,251,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(208,217,251,0.06) 1px, transparent 1px)",
        backgroundSize: "40px 40px",
      }}
    >
      {children}
    </div>
  );
}
