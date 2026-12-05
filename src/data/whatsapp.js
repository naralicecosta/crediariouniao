/**
 * MENSAGENS DE WHATSAPP e gerador de links.
 * Cada botão do site tem uma "chave" (ex.: 'catalogo', 'quarto', 'i1').
 * Com o número preenchido em site.js, o link abre com a mensagem certa.
 * Sem número, cai no link oficial da loja (mensagem fixa).
 */
import { WHATSAPP } from './site.js';

export const MENSAGENS = {
  geral: 'Olá! Vim pelo site e gostaria de falar com o Crediário União.',
  catalogo: 'Olá! Gostaria de receber o catálogo do Crediário União.',
  condicoes: 'Olá! Gostaria de saber mais sobre as condições de pagamento.',
  vendedor: 'Olá! Gostaria de falar com um vendedor do Crediário União.',
  videos: 'Olá! Vi o site e quero saber sobre os produtos mostrados nos vídeos.',
  disp: 'Olá! Gostaria de consultar a disponibilidade de um produto.',
  quarto: 'Olá! Gostaria de conhecer o catálogo de móveis para quarto do Crediário União.',
  sala: 'Olá! Tenho interesse nos móveis para sala. Poderia me enviar as opções?',
  cozinha: 'Olá! Tenho interesse nos móveis para cozinha. Poderia me enviar as opções?',
  eletro: 'Olá! Gostaria de conhecer as opções de eletrodomésticos do Crediário União.',
  colchoes: 'Olá! Tenho interesse em colchões. Poderia me enviar as opções?',
  outros: 'Olá! Gostaria de conhecer outros móveis e utilidades para casa do Crediário União.',
  i1: 'Olá! Vi no site e queria saber sobre sofás. Vocês têm?',
  i2: 'Olá! Vi no site e queria saber sobre racks. Vocês têm?',
  i3: 'Olá! Vi no site e queria saber sobre painéis para TV. Vocês têm?',
  i4: 'Olá! Vi no site e queria saber sobre aparadores. Vocês têm?',
  i5: 'Olá! Vi no site e queria saber sobre mesas de centro. Vocês têm?',
  i6: 'Olá! Vi no site e queria saber sobre aparelhos de som. Vocês têm?',
  i7: 'Olá! Vi no site e queria saber sobre guarda-roupas. Vocês têm?',
  i8: 'Olá! Vi no site e queria saber sobre camas. Vocês têm?',
  i9: 'Olá! Vi no site e queria saber sobre colchões. Vocês têm?',
  i10: 'Olá! Vi no site e queria saber sobre armários de cozinha. Vocês têm?',
  i11: 'Olá! Vi no site e queria saber sobre mesas e cadeiras. Vocês têm?',
  i12: 'Olá! Vi no site e queria saber sobre fogões. Vocês têm?',
  i13: 'Olá! Vi no site e queria saber sobre cooktops. Vocês têm?',
  i14: 'Olá! Vi no site e queria saber sobre panelas. Vocês têm?',
  i15: 'Olá! Vi no site e queria saber sobre potes. Vocês têm?',
  i16: 'Olá! Vi no site e queria saber sobre sanduicheiras. Vocês têm?',
  i17: 'Olá! Vi no site e queria saber sobre geladeiras. Vocês têm?',
  i18: 'Olá! Vi no site e queria saber sobre máquinas de lavar. Vocês têm?',
  i19: 'Olá! Vi no site e queria saber sobre ventiladores. Vocês têm?',
};

/**
 * Monta o link de WhatsApp para uma chave de mensagem.
 * Gerado no build (sem depender de JavaScript no navegador).
 * @param {keyof typeof MENSAGENS | string} chave
 * @returns {string}
 */
export function waLink(chave = 'geral') {
  const numero = (WHATSAPP.numero || '').replace(/\D/g, '');
  if (numero.length >= 12) {
    const texto = MENSAGENS[chave] || MENSAGENS.geral;
    return `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;
  }
  return WHATSAPP.linkOficial;
}
