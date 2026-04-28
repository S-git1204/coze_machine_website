import { renderHomePage } from './pages/Home';
import { renderProductsPage } from './pages/Products';
import { renderProductDetailPage } from './pages/ProductDetail';
import { renderAboutPage } from './pages/About';
import { renderContactPage } from './pages/Contact';
import { renderHeader, renderFooter } from './components/Header';

export class Router {
  private app: HTMLElement | null;
  private currentPage: string = 'home';
  private currentParam: string | undefined;

  constructor() {
    this.app = document.getElementById('app');
    this.setupHashChange();
    this.handleRoute();
  }

  private setupHashChange(): void {
    window.addEventListener('hashchange', () => this.handleRoute());
  }

  private handleRoute(): void {
    const hash = window.location.hash.slice(1) || 'home';
    const [page, param] = hash.split('/');
    this.currentPage = page || 'home';
    this.currentParam = param;
    this.render();
  }

  public navigate(page: string, param?: string): void {
    if (param) {
      window.location.hash = `${page}/${param}`;
    } else {
      window.location.hash = page;
    }
  }

  public toggleMobileMenu(): void {
    const mobileMenu = document.getElementById('mobile-menu');
    if (mobileMenu) {
      mobileMenu.classList.toggle('hidden');
    }
  }

  private renderPage(): string {
    switch (this.currentPage) {
      case 'home':
        return renderHomePage(this.navigate.bind(this));
      case 'products':
        return renderProductsPage(this.navigate.bind(this));
      case 'category':
        return renderProductsPage(this.navigate.bind(this), this.currentParam);
      case 'product':
        return renderProductDetailPage(this.navigate.bind(this), this.currentParam || '');
      case 'about':
        return renderAboutPage(this.navigate.bind(this));
      case 'contact':
        return renderContactPage(this.navigate.bind(this));
      default:
        return renderHomePage(this.navigate.bind(this));
    }
  }

  private render(): void {
    if (!this.app) return;

    const header = renderHeader(this.navigate.bind(this), this.currentPage);
    const pageContent = this.renderPage();
    const footer = renderFooter();

    this.app.innerHTML = header + pageContent + footer;
  }
}

// Initialize router
export function initApp(): void {
  const app = document.getElementById('app');
  if (!app) {
    console.error('App element not found');
    return;
  }

  // @ts-expect-error - window.router needs to be exposed for onclick handlers
  window.router = new Router();
}
