import { type Locator, type Page } from '@playwright/test';
import { Header } from '../components/header.component';
import { ProductCard } from '../components/product-card.component';

export type SortOption = 'az' | 'za' | 'lohi' | 'hilo';

export class InventoryPage {
  readonly header: Header;
  readonly cards: Locator;
  private readonly sort: Locator;

  constructor(private readonly page: Page) {
    this.header = new Header(page.locator('.header_container'));
    this.cards = page.getByTestId('inventory-item');
    this.sort = page.getByTestId('product-sort-container');
  }

  async open(): Promise<void> {
    await this.page.goto('/inventory.html');
  }

  product(name: string): ProductCard {
    return new ProductCard(this.cards.filter({ hasText: name }));
  }

  async sortBy(option: SortOption): Promise<void> {
    await this.sort.selectOption(option);
  }

  async productNames(): Promise<string[]> {
    const names = await this.cards.getByTestId('inventory-item-name').allTextContents();
    return names.map((name) => name.trim());
  }

  async prices(): Promise<number[]> {
    const texts = await this.cards.getByTestId('inventory-item-price').allTextContents();
    return texts.map((text) => Number(text.replace('$', '')));
  }
}
