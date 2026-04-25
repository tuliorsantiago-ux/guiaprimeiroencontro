import heroWoman from "@/assets/hero-woman.webp";
import productMockup from "@/assets/product-mockup.webp";
import bonusEnrolando from "@/assets/bonus-enrolando.webp";
import bonusRoteiro from "@/assets/bonus-roteiro.webp";
import bonusRadar from "@/assets/bonus-radar.webp";
import bonusChecklist from "@/assets/bonus-checklist.webp";
import VSLPlayer from "@/components/sales/VSLPlayer";

import CTAButton from "@/components/sales/CTAButton";
import CountdownTimer from "@/components/sales/CountdownTimer";
import { Check, Heart, Shield, Sparkles, Clock, Users, BookOpen, Headphones, Quote, Star } from "lucide-react";

const Index = () => {
  const dores = [
    {
      title: "Você se arruma com carinho…",
      text: "Escolhe a roupa, passa o perfume, sai com uma esperança pequena. E volta com aquele aperto no peito de novo.",
    },
    {
      title: "Ele some sem explicação",
      text: "Parecia interessado, conversou, fez planos. E de repente as mensagens espaçaram, as desculpas começaram, o silêncio venceu.",
    },
    {
      title: "Você descobre tarde demais",
      text: "Que ele nunca quis nada sério. Que estava só passando o tempo. Que você foi mais uma na lista dele.",
    },
    {
      title: "‘Aconteceu de novo comigo.’",
      text: "Aquela frase que vem na cabeça quando você se pega chorando num domingo, sem entender por que sempre é você.",
    },
  ];

  const pensamentos = [
    "‘Será que o problema sou eu?’",
    "‘Por que sempre escolho o errado?’",
    "‘Será que ainda dá tempo pra mim?’",
    "‘Será que eu vou ficar sozinha pra sempre?’",
    "‘Será que estou exigente demais?’",
    "‘Por que todo mundo encontrou alguém, menos eu?’",
  ];

  const beneficios = [
    "Sair de cada encontro com clareza — não com mais dúvida.",
    "Parar de gastar meses esperando uma definição que nunca chega.",
    "Reconhecer, em minutos, quem está ali pra ficar e quem está só passando.",
    "Voltar a confiar no seu olhar, na sua intuição e nas suas escolhas.",
    "Investir o seu tempo em quem realmente merece — e só nele.",
    "Sentir paz no fim da noite, mesmo quando a resposta for ‘não é ele’.",
  ];

  const aulas = [
    {
      n: "01",
      titulo: "Os 7 sinais que entregam a real intenção dele",
      desc: "Logo nos primeiros 30 minutos de conversa. Sem precisar perguntar. Sem precisar interrogar.",
    },
    {
      n: "02",
      titulo: "As perguntas leves que revelam tudo",
      desc: "Frases que parecem casuais — e que mostram exatamente o que ele quer (e o que ele esconde).",
    },
    {
      n: "03",
      titulo: "A linguagem do corpo dele",
      desc: "O que ele te diz sem abrir a boca. O olhar, as mãos, a postura — tudo entrega.",
    },
    {
      n: "04",
      titulo: "As 4 frases-armadilha",
      desc: "Aquelas frases bonitas que toda mulher 40+ precisa aprender a reconhecer. Você nunca mais vai cair.",
    },
    {
      n: "05",
      titulo: "Como sair do encontro com decisão",
      desc: "Com paz, com clareza e com a resposta que você precisa — pra seguir em frente sem se torturar.",
    },
  ];

  const bonus = [
    {
      icon: Sparkles,
      image: bonusEnrolando,
      titulo: "Bônus 1 — Ele Está Te Enrolando?",
      desc: "Sinais, testes e perguntas certas para descobrir a verdade e tomar decisões melhores.",
    },
    {
      icon: BookOpen,
      image: bonusRoteiro,
      titulo: "Bônus 2 — Roteiro de Conversa Inteligente",
      desc: "Saiba o que dizer, como ouvir e como criar conexões reais desde o primeiro papo.",
    },
    {
      icon: Headphones,
      image: bonusRadar,
      titulo: "Bônus 3 — Radar do Encontro",
      desc: "Observe, interprete e decida com clareza. Seu radar, suas escolhas, seu poder.",
    },
    {
      icon: Users,
      image: bonusChecklist,
      titulo: "Bônus 4 — Checklist Antes do Encontro",
      desc: "Prepare-se com intenção, confiança e clareza para viver encontros melhores.",
    },
  ];

  const depoimentos = [
    {
      texto:
        "Eu achei que era só mais um encontro normal… mas usando o que aprendi, percebi ali na hora que ele não queria nada sério. Antes eu teria me envolvido. Isso me poupou um desgaste enorme.",
      nome: "Carla",
      idade: "47 anos",
    },
    {
      texto:
        "Eu sempre criava expectativa muito rápido. Depois desse guia, eu comecei a observar mais… e foi impressionante como os sinais estavam ali o tempo todo.",
      nome: "Renata",
      idade: "52 anos",
    },
    {
      texto:
        "Parece simples, mas muda tudo. Hoje eu me sinto muito mais segura. Não fico mais naquela ansiedade esperando mensagem ou tentando entender comportamento.",
      nome: "Luciana",
      idade: "44 anos",
    },
    {
      texto:
        "Eu me identifiquei demais. Já tinha passado por várias situações iguais. Depois que comecei a aplicar, parei de perder tempo com quem não queria nada.",
      nome: "Patrícia",
      idade: "49 anos",
    },
    {
      texto:
        "Esse guia me trouxe uma coisa que eu não tinha há muito tempo: tranquilidade. Hoje eu consigo sair com alguém sem me envolver antes da hora.",
      nome: "Sandra",
      idade: "55 anos",
    },
  ];

  return (
    <main className="bg-background text-foreground overflow-x-hidden">
      {/* HERO + VSL — primeira dobra (layout de conversão centralizado) */}
      <section className="relative bg-gradient-hero min-h-[100svh] lg:h-screen lg:min-h-[640px] lg:max-h-[860px] flex items-center pt-20 pb-8 lg:py-4">
        <div className="container-narrow w-full">
          <div className="text-center fade-in-up max-w-3xl mx-auto">
            <span className="pill mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-dust" />
              Para mulheres cansadas de perder tempo
            </span>
            <h1 className="font-display text-walnut text-[2rem] sm:text-4xl lg:text-[2.5rem] text-balance leading-[1.08] mb-4">
              Chega de descobrir <em className="text-alert-red not-italic font-semibold">tarde demais</em> que ele nunca quis nada sério.
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground text-balance max-w-xl mx-auto mb-5">
              Aprenda a identificar a real intenção de um homem já no primeiro encontro — e nunca mais perca meses da sua vida com quem só está passando.
            </p>

            <div className="max-w-xl mx-auto mb-5">
              <VSLPlayer />
            </div>

            <div className="flex justify-center">
              <CTAButton />
            </div>
          </div>
        </div>
      </section>

      {/* DOR PROFUNDA */}
      <section className="py-16 sm:py-20 lg:py-24 bg-background">
        <div className="container-narrow">
          <div className="text-center mb-14">
            <div className="ornament mb-6">
              <Heart className="w-4 h-4" />
            </div>
            <h2 className="font-display text-3xl sm:text-5xl text-walnut text-balance mb-5">
              Eu sei como você se sente.
            </h2>
            <p className="text-lg text-muted-foreground text-balance">
              Porque eu já ouvi essa história tantas vezes. E talvez já tenha vivido ela também.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            {dores.map((d) => (
              <div key={d.title} className="pain-card">
                <h3 className="font-display text-xl text-walnut mb-3">{d.title}</h3>
                <p className="text-foreground/75 leading-relaxed">{d.text}</p>
              </div>
            ))}
          </div>

          <div className="mt-16">
            <p className="quote-block text-balance">
              Você não está cansada de encontros. Você está cansada de recomeçar do zero, de novo, e de novo, e de novo.
            </p>
          </div>
        </div>
      </section>

      {/* IDENTIFICAÇÃO INTENSA */}
      <section className="py-16 sm:py-20 lg:py-24 bg-card grain relative">
        <div className="container-narrow relative z-10">
          {/* HISTÓRIA PESSOAL */}
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-10">
              <div className="ornament mb-6">
                <Heart className="w-4 h-4" />
              </div>
              <span className="pill mb-5">Eu preciso te contar isso…</span>
              <h3 className="font-display text-2xl sm:text-4xl text-walnut text-balance leading-[1.15]">
                Porque durante muito tempo, eu fui exatamente como você.
              </h3>
            </div>

            <div className="bg-background/70 backdrop-blur-sm border border-border rounded-3xl p-7 sm:p-12 shadow-[var(--shadow-soft)] space-y-5 text-foreground/85 leading-relaxed text-base sm:text-lg">
              <p>Eu também já saí para encontros achando que poderia dar certo.</p>
              <p>
                Já ouvi coisas que me fizeram criar expectativa…
                <br />
                Já voltei pra casa com aquela sensação de que, finalmente, tinha encontrado alguém diferente.
              </p>

              <p className="font-display italic text-xl sm:text-2xl text-alert-red">Mas não era.</p>

              <p>
                Dias depois, ele mudava.
                <br />
                Esfriava.
                <br />
                Ou simplesmente sumia.
              </p>

              <p>E o pior não era nem o que ele fazia.</p>

              <p className="font-display italic text-xl sm:text-2xl text-walnut">
                Era o que ficava em mim depois.
              </p>

              <p>
                A dúvida…
                <br />
                A frustração…
                <br />
                A sensação de ter perdido tempo — de novo.
              </p>

              <div className="my-2 flex items-center gap-4">
                <span className="h-px flex-1 bg-border" />
                <span className="text-xs uppercase tracking-[0.25em] text-muted-foreground">Uma noite</span>
                <span className="h-px flex-1 bg-border" />
              </div>

              <p>Teve uma vez que eu lembro com muita clareza.</p>

              <p>Eu me arrumei com cuidado, tentei ir leve… sem expectativa.</p>

              <p>
                Mas ele foi atencioso.
                <br />
                Me elogiou.
                <br />
                Me olhou de um jeito que parecia sincero.
              </p>

              <p>E ali, por um momento, eu pensei:</p>

              <p className="font-display italic text-xl sm:text-2xl text-walnut pl-5 border-l-2 border-rose-dust/60">
                “Talvez agora seja diferente.”
              </p>

              <p className="font-display italic text-xl sm:text-2xl text-alert-red">Só que não foi.</p>

              <p>Em poucos dias, ele já estava distante.</p>

              <p>E foi ali que eu percebi:</p>

              <p className="font-display text-xl sm:text-2xl text-walnut">
                Não era a primeira vez.
              </p>

              <p>
                E, se eu continuasse do mesmo jeito… também não seria a última.
              </p>

              <p>Foi quando eu me fiz uma pergunta muito direta:</p>

              <p className="font-display italic text-2xl sm:text-3xl text-walnut text-center py-3">
                “O que eu não estou enxergando?”
              </p>

              <p>Porque, no fundo, os sinais sempre estiveram ali.</p>

              <p className="font-display italic text-xl sm:text-2xl text-alert-red">
                Eu só não sabia identificar.
              </p>
            </div>
          </div>

          {/* CONTINUAÇÃO DA HISTÓRIA */}
          <div className="max-w-2xl mx-auto mt-16 sm:mt-20 mb-16 sm:mb-20 space-y-5 text-foreground/85 leading-relaxed text-base sm:text-lg text-center">
            <p>E quando eu comecei a observar com mais atenção…</p>

            <p className="font-display italic text-2xl sm:text-3xl text-walnut">
              Tudo começou a fazer sentido.
            </p>

            <p>Eu percebi que um homem sempre mostra o que ele quer.</p>

            <p className="font-display italic text-xl sm:text-2xl text-alert-red">
              Mas não nas palavras.
            </p>

            <p>
              Nos detalhes.
              <br />
              Na forma como ele conduz o encontro.
              <br />
              Na forma como ele se posiciona.
            </p>
          </div>

          <div className="text-center mb-12">
            <span className="pill mb-5">Os pensamentos que ninguém ouve</span>
            <h2 className="font-display text-3xl sm:text-5xl text-walnut text-balance">
              Esses pensamentos passam pela sua cabeça também?
            </h2>
          </div>

          <div className="space-y-4 max-w-2xl mx-auto">
            {pensamentos.map((p, i) => (
              <div
                key={i}
                className="bg-background/70 backdrop-blur-sm border border-border rounded-2xl px-6 py-5 sm:px-8 sm:py-6 shadow-[var(--shadow-soft)]"
              >
                <p className="font-display text-xl sm:text-2xl text-walnut italic text-balance">
                  {p}
                </p>
              </div>
            ))}
          </div>

          <p className="text-center mt-12 text-lg text-muted-foreground max-w-xl mx-auto text-balance">
            Você não é a única. E você não está exagerando. Você só está cansada de acreditar e se decepcionar.
          </p>
        </div>
      </section>

      {/* VIRADA DE CHAVE */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="container-narrow">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div className="relative">
              <div className="absolute -inset-3 bg-warm-sand/30 rounded-3xl blur-2xl" />
              <img
                src={heroWoman}
                alt="Mulher madura serena olhando pela janela com uma xícara de café"
                width={900}
                height={1200}
                loading="lazy"
                decoding="async"
                className="relative rounded-3xl shadow-[var(--shadow-deep)] w-full h-auto object-cover"
              />
            </div>
            <div>
              
              <h2 className="font-display text-3xl sm:text-5xl text-walnut text-balance mb-6 leading-[1.1]">
                O problema <em className="text-alert-red not-italic font-semibold">não é você</em>.
              </h2>
              <div className="space-y-4 text-lg text-foreground/85 leading-relaxed">
                <p>Você não é difícil. Não é exigente demais. Não está velha demais.</p>
                <p>O que falta não é amor pra dar. O que falta é uma coisa muito mais simples, e muito mais libertadora:</p>
                <p className="font-display italic text-2xl text-walnut">
                  Falta clareza pra enxergar, logo no começo, quem está ali pra ficar.
                </p>
                <p>
                  Porque os sinais existem. Eles aparecem já no primeiro encontro. Você só nunca soube exatamente onde olhar.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* APRESENTAÇÃO DO PRODUTO */}
      <section className="py-16 sm:py-20 lg:py-24 bg-gradient-warm relative grain">
        <div className="container-wide relative z-10">
          <div className="text-center mb-14">
            <div className="ornament mb-6">
              <Sparkles className="w-4 h-4" />
            </div>
            <span className="pill mb-5">Foi por isso que eu organizei tudo de forma simples, direta e prática…</span>
            <h2 className="font-display text-4xl sm:text-6xl text-walnut text-balance leading-[1.05] mb-5">
              Guia Prático do Primeiro Encontro
            </h2>
            <p className="font-display italic text-2xl sm:text-3xl text-success-green font-semibold">
              Mulheres 40+
            </p>
            <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
              Não é um curso de namoro. É um caminho direto pra você nunca mais sair de um encontro sem saber a verdade.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-10 items-center max-w-5xl mx-auto">
            <div>
              <img
                src={productMockup}
                alt="Caderno aberto com caneta dourada, café e uma rosa seca"
                loading="lazy"
                decoding="async"
                width={900}
                height={900}
                className="rounded-3xl shadow-[var(--shadow-deep)] w-full h-auto"
              />
            </div>
            <div className="space-y-4">
              <h3 className="font-display text-2xl sm:text-3xl text-walnut">O que você vai conquistar:</h3>
              <ul className="space-y-3">
                {beneficios.map((b) => (
                  <li key={b} className="flex gap-3">
                    <span className="mt-1.5 flex-shrink-0 w-5 h-5 rounded-full bg-walnut flex items-center justify-center">
                      <Check className="w-3 h-3 text-cream" />
                    </span>
                    <span className="text-foreground/85 leading-relaxed">{b}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-4">
                <CTAButton label="Quero ter essa clareza agora" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DEPOIMENTOS */}
      <section className="py-16 sm:py-20 lg:py-24 bg-background">
        <div className="container-wide">
          <div className="text-center mb-14">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs uppercase tracking-[0.25em] text-rose-dust border border-rose-dust/30 mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-dust" />
              Depoimentos reais
            </span>
            <h2 className="font-display text-3xl sm:text-5xl text-walnut text-balance leading-[1.1]">
              O que outras mulheres <em className="text-rose-dust not-italic">estão percebendo</em>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl mx-auto">
            {depoimentos.map((d, i) => (
              <figure
                key={d.nome}
                className={`relative bg-card border border-border rounded-3xl p-7 sm:p-8 shadow-[var(--shadow-soft)] hover:-translate-y-1 hover:border-rose-dust/40 transition-all duration-500 flex flex-col ${
                  i === 0 ? "lg:col-span-1" : ""
                }`}
              >
                <Quote className="absolute -top-3 left-7 w-8 h-8 text-rose-dust/40 bg-background px-1" aria-hidden />
                <div className="flex gap-0.5 mb-4 text-gold-soft">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <blockquote className="font-display italic text-lg text-walnut/90 leading-relaxed text-balance flex-1">
                  “{d.texto}”
                </blockquote>
                <figcaption className="mt-6 pt-5 border-t border-border/60 flex items-center gap-3">
                  <span className="w-10 h-10 rounded-full bg-warm-sand/50 flex items-center justify-center font-display text-walnut text-base">
                    {d.nome.charAt(0)}
                  </span>
                  <div>
                    <p className="font-display text-walnut text-base leading-tight">{d.nome}</p>
                    <p className="text-xs text-muted-foreground tracking-wide">{d.idade}</p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>

          <p className="text-center mt-12 text-sm text-muted-foreground italic">
            Depoimentos enviados por alunas. Resultados variam de acordo com a aplicação de cada uma.
          </p>
        </div>
      </section>

      {/* AS 5 AULAS */}
      <section className="py-16 sm:py-20 lg:py-24 bg-background">
        <div className="container-narrow">
          <div className="text-center mb-14">
            <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-walnut text-cream text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] mb-5 shadow-[var(--shadow-deep)]">
              <span className="w-1.5 h-1.5 rounded-full bg-gold-soft" />
              Vídeos Aulas Práticas
            </span>
            <h2 className="font-display text-3xl sm:text-5xl text-walnut text-balance mb-4">
              Tudo o que você vai descobrir
            </h2>
            <p className="text-lg text-muted-foreground text-balance">
              Conteúdo direto, íntimo e prático. Sem enrolação. Sem teoria que não cabe na sua vida real.
            </p>
          </div>

          <div className="space-y-5">
            {aulas.map((aula) => (
              <div
                key={aula.n}
                className="group flex gap-5 sm:gap-7 p-6 sm:p-8 rounded-2xl border border-border bg-card hover:border-rose-dust/40 transition-all duration-500"
              >
                <div className="flex-shrink-0">
                  <span className="font-display text-4xl sm:text-5xl text-rose-dust/70 group-hover:text-rose-dust transition-colors duration-500">
                    {aula.n}
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-xl sm:text-2xl text-walnut mb-2 leading-tight">
                    {aula.titulo}
                  </h3>
                  <p className="text-foreground/75 leading-relaxed">{aula.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BÔNUS */}
      <section className="py-16 sm:py-20 lg:py-24 bg-card grain relative">
        <div className="container-wide relative z-10">
          <div className="text-center mb-14">
            <span className="pill mb-5 text-success-green font-semibold">E ainda tem mais</span>
            <h2 className="font-display text-3xl sm:text-5xl text-walnut text-balance mb-4">
              4 bônus exclusivos pra você
            </h2>
            <p className="text-lg text-muted-foreground text-balance max-w-xl mx-auto">
              Pensados especialmente pra te acompanhar em cada passo dessa nova jornada.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-5 max-w-4xl mx-auto">
            {bonus.map((b) => {
              const Icon = b.icon;
              return (
                <div
                  key={b.titulo}
                  className="bg-background rounded-2xl overflow-hidden border border-border shadow-[var(--shadow-soft)] hover:-translate-y-1 transition-transform duration-500 flex flex-col"
                >
                  <div className="aspect-[4/5] overflow-hidden bg-warm-sand/20">
                    <img
                      src={b.image}
                      alt={b.titulo}
                      loading="lazy"
                      decoding="async"
                      width={800}
                      height={1000}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-7 flex-1 flex flex-col">
                    <div className="w-12 h-12 rounded-full bg-warm-sand/40 flex items-center justify-center mb-5">
                      <Icon className="w-5 h-5 text-walnut" />
                    </div>
                    <h3 className="font-display text-xl text-walnut mb-3 leading-tight">{b.titulo}</h3>
                    <p className="text-foreground/75 leading-relaxed">{b.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* GARANTIA */}
      <section className="py-16 sm:py-20 lg:py-24 bg-background">
        <div className="container-narrow">
          <div className="bg-gradient-warm rounded-3xl p-8 sm:p-14 text-center shadow-[var(--shadow-soft)] border border-border relative overflow-hidden">
            <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full bg-gold-soft/20 blur-3xl" />
            <div className="relative z-10">
              <div className="inline-flex w-20 h-20 rounded-full bg-walnut items-center justify-center mb-6 shadow-[var(--shadow-deep)]">
                <Shield className="w-9 h-9 text-cream" />
              </div>
              <h2 className="font-display text-3xl sm:text-5xl text-walnut text-balance mb-5">
                Garantia incondicional de 7 dias
              </h2>
              <div className="max-w-xl mx-auto space-y-4 text-lg text-foreground/85">
                <p>
                  Você assiste tudo, aplica, e se em 7 dias sentir que não foi pra você — basta enviar um e-mail.
                </p>
                <p className="font-display italic text-2xl text-walnut">
                  Devolvo cada centavo. Sem perguntas. Sem constrangimento.
                </p>
                <p className="text-muted-foreground">O risco é todo meu. Porque eu sei o que esse Guia faz.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CHECKOUT / CTA FINAL */}
      <section id="checkout" className="py-16 sm:py-20 lg:py-24 bg-walnut text-cream relative overflow-hidden">
        <div className="absolute inset-0 grain opacity-40" />
        <div className="absolute -top-40 -left-20 w-96 h-96 rounded-full bg-rose-dust/15 blur-3xl" />
        <div className="absolute -bottom-40 -right-20 w-96 h-96 rounded-full bg-gold-soft/15 blur-3xl" />

        <div className="container-narrow relative z-10 text-center">
          <span
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs sm:text-sm uppercase tracking-[0.22em] mb-6 font-bold text-white shadow-[0_12px_30px_-10px_hsl(142_70%_30%/0.6)] animate-[softPulse_2s_ease-in-out_infinite]"
            style={{
              background:
                "linear-gradient(135deg, hsl(142 72% 42%) 0%, hsl(142 65% 35%) 100%)",
            }}
          >
            <Clock className="w-4 h-4" />
            A escolha é sua, agora
          </span>

          <div className="flex flex-col items-center gap-4 mb-8">
            <CountdownTimer />
            <p className="text-sm sm:text-base text-cream/85 max-w-md text-balance">
              Esse segredo só será liberado para as{" "}
              <span className="font-semibold" style={{ color: "hsl(0 78% 60%)" }}>
                primeiras 300 mulheres
              </span>{" "}
              que decidirem mudar o jogo.
            </p>
          </div>
          <h2 className="font-display text-4xl sm:text-6xl text-cream text-balance leading-[1.05] mb-6">
            Quanto tempo mais você vai esperar pra parar de sofrer com isso?
          </h2>
          <p className="text-lg sm:text-xl text-cream/80 max-w-2xl mx-auto text-balance mb-10">
            Você pode fechar essa página agora e seguir como está. Esperando. Tentando. Se decepcionando. Ou pode fazer algo diferente, hoje, pra finalmente ter outro resultado.
          </p>

          <div className="bg-cream/5 backdrop-blur-sm border border-cream/15 rounded-3xl p-8 sm:p-10 max-w-lg mx-auto mb-10">
            <p className="text-cream/70 text-sm uppercase tracking-[0.2em] mb-2">Acesso completo</p>
            <p className="font-display text-cream text-3xl sm:text-4xl mb-1">
              Guia + 4 Bônus
            </p>
            <p className="text-cream/60 mb-6">Acesso imediato e vitalício</p>

            <div className="flex items-baseline justify-center gap-3 mb-6">
              <span className="line-through text-lg" style={{ color: "hsl(0 75% 60%)" }}>de R$ 297</span>
              <span className="font-display text-5xl sm:text-6xl" style={{ color: "hsl(142 70% 55%)" }}>R$ 47</span>
            </div>
            <p className="text-cream/70 text-sm mb-8">ou 12x de R$ 4,70 no cartão</p>

            <a
              href="https://pay.kiwify.com.br/M8lVj3j"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full px-6 py-5 rounded-full font-semibold text-base sm:text-lg text-white transition-all duration-500 shadow-[0_20px_50px_-15px_hsl(142_70%_40%/0.6)] hover:scale-[1.03] animate-[softPulse_2s_ease-in-out_infinite] hover:animate-none"
              style={{ background: "linear-gradient(135deg, hsl(142 72% 42%) 0%, hsl(142 65% 35%) 100%)" }}
            >
              Sim, eu quero o meu acesso agora
            </a>
            <p className="text-cream/50 text-xs mt-4 tracking-wide">
              Pagamento 100% seguro • Garantia de 7 dias
            </p>
          </div>

          <p className="font-display italic text-2xl sm:text-3xl text-cream/85 max-w-xl mx-auto text-balance">
            Você merece chegar em casa, depois de um encontro, com paz no peito. Não com mais um nó.
          </p>
        </div>
      </section>

      {/* ROTEIRO COMPLETO DA VSL */}
      {/* FOOTER */}
      <footer className="py-10 bg-walnut text-cream/60 text-center text-sm">
        <div className="container-wide space-y-2">
          <p className="font-display text-cream text-xl">Guia Prático do Primeiro Encontro</p>
          <p>Feito com cuidado para <span className="text-success-green font-semibold">mulheres 40+</span></p>
          <p className="text-cream/40 text-xs pt-4">
            © {new Date().getFullYear()} Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </main>
  );
};

export default Index;
