import heroImage from '@assets/generated_images/modern_saas_dashboard_abstract_background.png';

export function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen w-full">
      {/* Left: Form Side */}
      <div className="flex w-full flex-col justify-center px-8 lg:w-1/2 lg:px-12 xl:px-24">
        <div className="mx-auto w-full max-w-sm">
          {children}
        </div>
      </div>

      {/* Right: Image Side */}
      <div className="hidden w-1/2 bg-muted lg:block relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/10 mix-blend-overlay z-10" />
        <img
          src={heroImage}
          alt="Dashboard Preview"
          className="h-full w-full object-cover animate-in fade-in duration-1000 zoom-in-105"
        />
        <div className="absolute bottom-12 left-12 right-12 z-20">
          <blockquote className="space-y-2 rounded-2xl bg-white/10 p-6 backdrop-blur-md border border-white/20 text-white shadow-2xl">
            <p className="text-lg font-medium leading-relaxed">
              "TaskFlow has completely transformed how our team manages projects. The interface is intuitive, and the features are exactly what we needed to scale."
            </p>
            <footer className="text-sm font-medium text-white/80">
              Sofia Davis, Product Manager
            </footer>
          </blockquote>
        </div>
      </div>
    </div>
  );
}
