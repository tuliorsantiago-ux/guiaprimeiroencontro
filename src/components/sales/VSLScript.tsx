const VSLScript = () => {
  const sections = [
    {
      label: "01 — Abertura",
      title: "Hook inicial",
      lines: [
        "Você se arrumou. Escolheu a roupa com cuidado. Passou aquele perfume que adora.",
        "Saiu de casa com uma esperança pequena, daquelas que a gente quase não admite mais sentir.",
        "E mais uma vez… voltou pra casa com aquele aperto no peito.",
        "Se isso já aconteceu com você, fica comigo nos próximos minutos. Por favor.",
      ],
    },
    {
      label: "02 — Aprofundamento da dor",
      title: "Você não está sozinha",
      lines: [
        "Ele parecia diferente. Olhava nos seus olhos, dizia coisas bonitas, falava em recomeço.",
        "Você baixou a guarda. Aquela guarda que custou anos pra ser construída.",
        "Acreditou. Sorriu sozinha olhando o celular. Imaginou um futuro.",
        "E aí ele sumiu. Ou apareceu casado. Ou disse que ‘não estava num momento bom’.",
        "E você ficou ali, se perguntando como não viu. Como caiu de novo. Como demorou tanto pra entender.",
      ],
    },
    {
      label: "03 — Intensificação emocional",
      title: "Os pensamentos que ninguém ouve",
      lines: [
        "‘Será que o problema sou eu?’",
        "‘Por que sempre acontece comigo?’",
        "‘Será que ainda dá tempo de viver um amor de verdade?’",
        "‘Será que todo mundo encontrou o seu, menos eu?’",
        "Eu sei desses pensamentos porque eles também já passaram pela minha cabeça. E pela cabeça de centenas de mulheres que conversaram comigo.",
      ],
    },
    {
      label: "04 — Quebra de crença",
      title: "O problema não é você",
      lines: [
        "Você não é difícil. Não é exigente demais. Não está velha demais.",
        "O que falta não é amor pra dar. O que falta é uma coisa muito mais simples.",
        "Falta clareza. Clareza pra enxergar, logo no começo, quem está ali pra ficar e quem está só passando.",
        "Porque os sinais existem. Eles aparecem já no primeiro encontro. Você só nunca soube onde olhar.",
      ],
    },
    {
      label: "05 — Apresentação da solução",
      title: "Apresento a você o Guia",
      lines: [
        "Foi por isso que eu criei o Guia Prático do Primeiro Encontro — feito especialmente pra mulheres que já passaram dos 40 e não querem mais perder tempo.",
        "Não é um curso de namoro. Não é dica genérica de revista.",
        "É um caminho direto, íntimo e prático pra você nunca mais sair de um encontro sem saber a verdade.",
      ],
    },
    {
      label: "06 — O método",
      title: "Como funciona",
      lines: [
        "Em cada encontro, um homem mostra muito mais do que ele imagina. No jeito de falar, no que evita responder, no que faz com o tempo dele.",
        "Eu te ensino a observar esses pequenos sinais que entregam tudo: se ele quer compromisso, se quer só passar o tempo, se está fugindo de algo.",
        "Sem precisar perguntar. Sem precisar interrogar. Sem precisar se humilhar.",
      ],
    },
    {
      label: "07 — Benefícios",
      title: "Como vai ser a sua vida",
      lines: [
        "Você vai sair de cada encontro com a resposta. Não com mais dúvida.",
        "Vai parar de gastar meses esperando uma definição que nunca vem.",
        "Vai escolher com quem investir o seu tempo — em vez de ficar torcendo pra dar certo.",
        "E, principalmente: vai voltar a confiar em você. No seu olhar. Na sua intuição. Nas suas escolhas.",
      ],
    },
    {
      label: "08 — As 5 aulas",
      title: "O que você vai aprender",
      lines: [
        "Aula 1 — Os 7 sinais que entregam a real intenção dele nos primeiros 30 minutos.",
        "Aula 2 — As perguntas leves (que parecem inocentes) que revelam tudo.",
        "Aula 3 — A linguagem do corpo: o que ele diz sem abrir a boca.",
        "Aula 4 — As 4 frases-armadilha que toda mulher 40+ precisa reconhecer.",
        "Aula 5 — Como sair do encontro com clareza, decisão e paz.",
      ],
    },
    {
      label: "09 — Bônus",
      title: "Você ainda recebe 4 bônus",
      lines: [
        "Bônus 1 — Guia ‘Red Flags Silenciosas’: os sinais que parecem normais e não são.",
        "Bônus 2 — Roteiro do segundo encontro: o que observar quando o interesse parece real.",
        "Bônus 3 — Áudio ‘Reconstruindo a confiança’: pra ouvir nos dias difíceis.",
        "Bônus 4 — Comunidade reservada de mulheres 40+ que estão na mesma jornada que você.",
      ],
    },
    {
      label: "10 — Garantia",
      title: "7 dias de garantia incondicional",
      lines: [
        "Você assiste tudo, aplica, e se em 7 dias sentir que não foi pra você, basta enviar um e-mail.",
        "Devolvo cada centavo. Sem perguntas. Sem constrangimento.",
        "O risco é todo meu. Porque eu sei o que esse Guia faz.",
      ],
    },
    {
      label: "11 — Chamada final",
      title: "A escolha é sua",
      lines: [
        "Você pode fechar essa página agora e seguir como está. Esperando. Tentando. Se decepcionando.",
        "Ou pode fazer algo diferente, hoje, pra finalmente ter outro resultado.",
        "Clica no botão aqui embaixo. Garante o seu acesso. E começa ainda hoje a olhar pros encontros — e pra você mesma — de um jeito completamente novo.",
      ],
    },
  ];

  return (
    <div className="space-y-12">
      {sections.map((section) => (
        <article key={section.label} className="space-y-3">
          <div className="flex items-center gap-3">
            <span className="text-xs uppercase tracking-[0.22em] text-rose-dust font-medium">
              {section.label}
            </span>
            <span className="h-px flex-1 bg-border" />
          </div>
          <h3 className="font-display text-2xl sm:text-3xl text-walnut">
            {section.title}
          </h3>
          <div className="space-y-3 text-foreground/85 text-[1.05rem] leading-relaxed">
            {section.lines.map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </div>
        </article>
      ))}
    </div>
  );
};

export default VSLScript;
