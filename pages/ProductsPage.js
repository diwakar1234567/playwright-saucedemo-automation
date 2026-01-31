class ProductsPage {
  constructor(page) {
    this.page = page;
    this.title = page.getByText('Products');
    this.addBackpack = page.locator('#add-to-cart-sauce-labs-backpack');
    this.cartIcon = page.locator('.shopping_cart_link');
    this.menuBtn = page.locator('#react-burger-menu-btn');
    this.logoutBtn = page.locator('#logout_sidebar_link');
  }

  async addProductToCart() {
    await this.addBackpack.click();
  }

  async openCart() {
    await this.cartIcon.click();
  }

  async logout() {
    await this.menuBtn.click();
    await this.logoutBtn.click();
  }
}

module.exports = { ProductsPage };
