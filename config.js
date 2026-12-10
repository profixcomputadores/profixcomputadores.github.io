// Configuração do site público da ProFix. A URL da API é pública (não é segredo); sem token.
window.PROFIX_SITE = { API_URL: 'https://script.google.com/macros/s/AKfycbzcEhxoCV88_Kp-EjIYaSOhbpH1yrqDWs4iOB-Sn9L88aikPKzn2ZoNaB0M-yCepSQ/exec',
  WHATSAPP_NUMERO: '5515976047306',
  WHATSAPP_EXIBICAO: '(15) 97604-7306',
  // Campanha temporária: altere somente este bloco para mudar datas e textos.
  // As datas são inclusivas e comparadas no fuso de Sorocaba.
  CAMPANHA: {
    id: 'fim-de-ano-2026',
    inicio: '2026-12-08',
    fim: '2027-01-06',
    fuso: 'America/Sao_Paulo',
    faixa: 'Campanha de Natal e fim de ano',
    titulo: 'Seu computador pronto para o fim de ano',
    texto: 'Seu PC está lento, esquentando ou travando? Agende um atendimento com a ProFix em Sorocaba. Fazemos diagnóstico, limpeza interna e otimização de computadores.',
    botao: 'Pedir orçamento pelo WhatsApp',
    apoio: 'Atendimento com agendamento em Sorocaba.',
    mensagemWhatsApp: 'Olá! Vi a campanha de fim de ano da ProFix e gostaria de pedir um orçamento para meu computador ou notebook.'
  },
  // Desconto do Pix (%) de RESERVA: o valor que vale é o do CRM (o Pedro muda em Mais › Desconto no Pix). Usado só se a API não responder. Nunca escrever o % no HTML.
  PIX_PCT_PADRAO: 5,
  // Fotos REAIS dos PCs montados pelo Pedro (pasta img/pcs/, ver img/pcs/LEIA-ME.md).
  // pc1 a pc3 aparecem nos cards (Home Office, Corporativa, Gamer); pc1 a pc6 na galeria.
  // Exemplo: pc1: { arquivo: 'pc1.webp', alt: 'PC Home Office montado pela ProFix' }
  FOTOS_PCS: {
    pc1: { arquivo: 'pc1.webp', alt: 'PC montado pela ProFix: kit branco com Core i5-4570, GTX 750 Ti, 16 GB e SSD 240 GB, com monitor e teclado' },
    pc2: { arquivo: 'pc2.webp', alt: 'PC montado pela ProFix: gabinete preto com Core i7-2600, RX 550, 16 GB e SSD 512 GB, lateral de vidro' },
    pc3: { arquivo: 'pc3.webp', alt: 'PC montado pela ProFix: gabinete preto com coolers RGB e lateral de vidro' },
    pc4: { arquivo: 'pc4.webp', alt: 'PC montado pela ProFix: interior do PC preto com Core i7-2600 e coolers RGB' },
    pc5: { arquivo: 'pc5.webp', alt: 'PC montado pela ProFix: detalhe dos coolers RGB e placa de vídeo do PC preto i7-2600' },
    pc6: { arquivo: 'pc6.webp', alt: 'PC montado pela ProFix: montagem interna com cooler de CPU, memórias e placa de vídeo' }
  }
};
