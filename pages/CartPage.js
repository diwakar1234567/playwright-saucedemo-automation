class CartPage {
  constructor(page) {
    this.page = page;
    this.cartItem = page.locator('.inventory_item_name');
  }
}

module.exports = { CartPage };
