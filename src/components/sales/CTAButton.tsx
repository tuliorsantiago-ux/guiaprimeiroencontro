import { ArrowRight } from "lucide-react";

interface CTAButtonProps {
  label?: string;
  sublabel?: string;
}

const CTAButton = ({
  label = "Quero garantir o meu acesso agora",
  sublabel = "Acesso imediato — pagamento 100% seguro",
}: CTAButtonProps) => {
  return (
    <div className="flex flex-col items-center gap-2.5">
      <a
        href="https://pay.kiwify.com.br/M8lVj3j"
        target="_blank"
        rel="noopener noreferrer"
        className="group relative inline-flex items-center justify-center gap-3 px-7 py-4 sm:px-9 sm:py-5 rounded-full font-semibold text-base sm:text-lg text-white w-full sm:w-auto max-w-md transition-all duration-500 hover:scale-[1.03] animate-[softPulse_2s_ease-in-out_infinite] hover:animate-none shadow-[0_20px_50px_-15px_hsl(142_70%_40%/0.6)]"
        style={{
          background:
            "linear-gradient(135deg, hsl(142 72% 42%) 0%, hsl(142 65% 35%) 100%)",
        }}
      >
        <span className="text-balance">{label}</span>
        <ArrowRight className="w-5 h-5 transition-transform duration-500 group-hover:translate-x-1" />
      </a>
      <p className="text-xs text-muted-foreground tracking-wide text-center">
        {sublabel}
      </p>
    </div>
  );
};

export default CTAButton;
