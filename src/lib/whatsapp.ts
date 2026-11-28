import { SITE_CONFIG } from '../config/site.ts';
import { formatPrice } from '../data/products.ts';

export interface WhatsAppOrderItem {
  name: string;
  quantity: number;
  unitPrice: number;
  variant?: string;
}

function sanitizeText(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

export function formatBuyNowMessage(item: WhatsAppOrderItem): string {
  const safeName = sanitizeText(item.name);
  const safeVariant = item.variant ? sanitizeText(item.variant) : '';
  const estimatedTotal = item.unitPrice * item.quantity;

  const lines = [
    `Hi! I found ${SITE_CONFIG.brandName} (@${SITE_CONFIG.brandHandle}) and would like to inquire about placing an order.`,
    '',
    'Product:',
    `${safeName}${safeVariant ? ` (${safeVariant})` : ''}`,
    `Quantity: ${item.quantity}`,
    `Estimated Price: ${formatPrice(item.unitPrice)} each`,
    `Estimated Total: ${formatPrice(estimatedTotal)}`,
    '',
    "I'd like to discuss customization options, delivery charges, and the final price.",
    '',
    'Thank you!',
  ];

  return lines.join('\n');
}

export function formatCartCheckoutMessage(
  items: WhatsAppOrderItem[],
  estimatedTotal: number
): string {
  const itemBlocks = items.map((item) => {
    const safeName = sanitizeText(item.name);
    const safeVariant = item.variant ? sanitizeText(item.variant) : '';
    const priceLabel =
      item.quantity > 1
        ? `${formatPrice(item.unitPrice)} each`
        : `${formatPrice(item.unitPrice)}`;

    return [
      `${safeName}${safeVariant ? ` (${safeVariant})` : ''}`,
      `Quantity: ${item.quantity}`,
      `Estimated Price: ${priceLabel}`,
    ].join('\n');
  });

  const lines = [
    `Hi! I found your website (${SITE_CONFIG.brandName}) and would like to inquire about placing an order.`,
    '',
    "Here are the products I'm interested in:",
    '',
    itemBlocks.join('\n\n'),
    '',
    `Estimated Total: ${formatPrice(estimatedTotal)}`,
    '',
    "I'd like to discuss customization options, delivery charges, and the final price.",
    '',
    'Thank you!',
  ];

  return lines.join('\n');
}

export function buildWhatsAppUrl(
  message: string,
  whatsappNumber = SITE_CONFIG.whatsappNumber
): string {
  const cleanNumber = whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

export function buildDirectChatUrl(whatsappNumber = SITE_CONFIG.whatsappNumber): string {
  return buildWhatsAppUrl(
    `Hi Hani! I visited ${SITE_CONFIG.brandName} and would love to ask about a crochet item or custom order.`,
    whatsappNumber
  );
}
