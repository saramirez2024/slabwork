import Logo from "@/components/ui/logo";

export default function Footer() {
  return (
    <footer className="py-12 px-4 bg-dark-card">
      <hr
        className="max-w-6xl mx-auto mb-8"
        style={{ background: 'linear-gradient(90deg, transparent, #10B981, transparent)', height: '2px', border: 'none' }}
      />
      <div className="max-w-6xl mx-auto text-center">
        <div className="mb-4 flex justify-center">
          <Logo size="lg" />
        </div>
        <p className="text-text-muted text-sm mb-2">
          &copy; 2026 SlabWork. All rights reserved.
        </p>
        <p className="text-text-muted text-sm">
          Questions? Call <span className="text-gradient">[SAM_PHONE_NUMBER]</span> or email <span className="text-gradient">samramirezdev@gmail.com</span>
        </p>
      </div>
    </footer>
  );
}
