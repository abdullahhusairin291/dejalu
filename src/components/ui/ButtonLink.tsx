type Props = {
  href: string;
  variant: "terang" | "garis" | "marun" | "kaca";
  className?: string;
  children: React.ReactNode;
};

const variants = {
  terang: "border-putih bg-putih text-hitam hover:border-perak hover:bg-perak",
  garis: "border-putih bg-hitam text-putih hover:bg-putih hover:text-hitam",
  kaca: "border-putih/40 bg-putih/10 text-putih hover:border-putih hover:bg-putih/20",
  marun: "border-marun bg-marun text-putih hover:border-marun-tua hover:bg-marun-tua",
};

export function ButtonLink({ href, variant, className = "", children }: Props) {
  return (
    <a
      href={href}
      className={`inline-flex min-h-13 items-center justify-center rounded-full border-2 px-6 py-3 text-center font-semibold transition-colors active:translate-y-0.5 ${variants[variant]} ${className}`}
    >
      {children}
    </a>
  );
}
