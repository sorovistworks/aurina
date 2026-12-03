// Garbh Reiki ebook shop settings. The ONLY place the checkout link lives.
// Going from Dodo's test mode to live means changing checkoutUrl (test.checkout... → checkout...) and nothing else.
export const SHOP = {
  price: '$27',
  // Dodo Payments link for the product, from Products → Share (no redirect_url: it is added below).
  // Empty means "not open yet": buy buttons scroll to the buy box, which says checkout opens soon.
  checkoutUrl: 'https://test.checkout.dodopayments.com/buy/pdt_0NtGCmoMRfoWH290U4G7n',
  thankYouPage: 'garbh-thank-you.html',
  supportEmail: 'hello@aurinahealing.com',
};

// Every element with data-checkout becomes a link to the checkout, which returns to the thank-you page.
export function wireBuyButtons(root = document) {
  const buttons = root.querySelectorAll('[data-checkout]');
  if (!SHOP.checkoutUrl) {
    buttons.forEach((a) => {
      if (a.hasAttribute('data-checkout-final')) {
        a.setAttribute('data-demo-contact', '');
        a.setAttribute('data-demo-note', 'Checkout opens soon. Thank you for waiting.');
      }
    });
    return;
  }
  const back = new URL(SHOP.thankYouPage, location.href).href;
  const url = new URL(SHOP.checkoutUrl);
  url.searchParams.set('quantity', '1');
  url.searchParams.set('redirect_url', back);
  buttons.forEach((a) => { a.href = url.href; });
}

// Fills data-support-email elements (text and mailto link).
export function fillSupportEmail(root = document) {
  root.querySelectorAll('[data-support-email]').forEach((el) => {
    el.textContent = SHOP.supportEmail;
    if (el.tagName === 'A') el.href = `mailto:${SHOP.supportEmail}`;
  });
}
