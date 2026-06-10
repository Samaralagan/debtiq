export default function Footer() {


  return (
    <>
      <footer className="border-t border-border/50 bg-card/30 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col items-center justify-center gap-8">
            {/* Brand Section */}
            <div className="space-y-4 text-center">
              <div className="flex items-center justify-center gap-2">
                <img src="/logo.png" alt="DebtIQ Logo" className="w-[12rem] h-[4rem]" />
              </div>
              <p className="text-sm font-mono text-muted-foreground leading-relaxed max-w-2xl">
                <span className="syntax-comment">// </span>
                Your AI-powered solution for managing technical debt, optimizing code quality, and driving efficient software development.
              </p>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="mt-8 pt-8 border-t border-border/30 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm font-mono text-muted-foreground">
              <span className="syntax-comment">// </span>
              © 2025 DebtIQ. All rights reserved.
            </p>

          </div>
        </div>
      </footer>

    </>
  );
}
