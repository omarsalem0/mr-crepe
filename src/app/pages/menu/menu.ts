import {
  Component,
  inject,
  signal,
  computed,
  OnInit,
  AfterViewInit,
  HostListener,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { MENU_ITEMS, SINGLE_BRANCH } from '../../data/menu.data';
import { MenuItem } from '../../models/food.model';
import { CartService } from '../../services/cart.service';
import { ProductCardComponent } from '../../components/product-card/product-card';

export interface MenuCategorySection {
  id: string;
  indexLabel: string;
  name: string;
  enName: string;
  tileImage: string;
  isPizzaTile?: boolean;
  minPrice: number;
  items: MenuItem[];
}

export interface CategoryTile {
  id: string;
  name: string;
  count: number;
  image: string;
  isLive?: boolean;
  isPizza?: boolean;
}

@Component({
  selector: 'app-menu',
  imports: [CommonModule, ProductCardComponent],
  templateUrl: './menu.html',
  styleUrl: './menu.scss',
})
export class MenuComponent implements OnInit, AfterViewInit {
  protected readonly cartService = inject(CartService);
  private readonly route = inject(ActivatedRoute);

  readonly allItems = MENU_ITEMS;
  readonly branch = SINGLE_BRANCH;
  readonly totalMenuItemsCount = MENU_ITEMS.length;

  readonly activeCategory = signal<string>('offers');
  readonly showStickyBar = signal<boolean>(false);
  readonly addedOfferId = signal<string | null>(null);

  // Marquee items (Crepes & Pizzas only)
  readonly marqueeWords = [
    'بيتزا مارجريتا',
    'كريب استربس',
    'كريب سوبر كرانشي',
    'بيتزا مشكل جبن',
    'كريب شاورما لحم',
    'كريب مهند',
    'كريب باظظ خالص',
    'بيتزا سوبر سوبريم',
    'كريب زنجر حار',
    'كريب فاهيتا',
  ];

  // Category Navigation Pills
  readonly categoryNavList = [
    { id: 'offers', name: 'العروض' },
    { id: 'pizza', name: 'البيتزا' },
    { id: 'chicken-crepe', name: 'كريب الدجاج' },
    { id: 'meat-crepe', name: 'كريب اللحوم' },
    { id: 'mix-crepe', name: 'ميكس كريب' },
    { id: 'new-mix', name: 'جديد مستر كريب' },
    { id: 'breakfast', name: 'كريب فطار وجبن' },
  ];

  // Offers (Crepes & Pizza ONLY)
  readonly promoOffers: MenuItem[] = [
    {
      id: 'offer-mr-crepe-box-240',
      name: 'بوكس التوفير الملكي (كريب & بيتزا)',
      arabicName: 'بوكس اللمة',
      description: '3 كريب سوبر (كرانشي + بانيه + سجق) أو بيتزا مشكل + بطاطس مقرمشة.',
      price: 240,
      category: 'new-mix',
      categoryLabel: 'العروض',
      imageUrl: 'menu/mega/5.webp',
      badge: 'العرض الأقوى',
      prepTime: '20-25 دقيقة',
    },
    {
      id: 'offer-single-145',
      name: 'عرض 145 جنيه (أولد سكول كريب)',
      arabicName: 'كومبو التوفير الفردي',
      description: 'كريب كبير من اختيارك (كرانشي دجاج أو سجق) مع بطاطس ذهبية مقرمشة.',
      price: 145,
      category: 'chicken-crepe',
      categoryLabel: 'العروض',
      imageUrl: 'menu/chicken/6.webp',
      badge: 'عرض 145 ج',
      prepTime: '15 دقيقة',
    },
    {
      id: 'offer-double-275',
      name: 'عرض 275 جنيه (دوبل كريب ميكس)',
      arabicName: 'عرض الصحاب المزدوج',
      description: '2 كريب جامبو سوبر ميكس (كرانشي + زنجر أو لحوم) + 2 صوص خاص.',
      price: 275,
      category: 'mix-crepe',
      categoryLabel: 'العروض',
      imageUrl: 'menu/mix/7.webp',
      badge: 'عرض 275 ج',
      prepTime: '20 دقيقة',
    },
    {
      id: 'offer-pizza-crepe-275',
      name: 'عرض 275 جنيه (بيتزا & كريب رانش)',
      arabicName: 'عرض اللمة السوبر',
      description: '1 بيتزا وسط مشكل جبن موزاريلا + 1 كريب كرانشي رانش مقرمش.',
      price: 275,
      category: 'pizza',
      categoryLabel: 'العروض',
      imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80',
      badge: 'عرض بيتزا',
      prepTime: '25 دقيقة',
    },
  ];

  readonly categorySections = computed<MenuCategorySection[]>(() => {
    const defs = [
      {
        id: 'pizza',
        indexLabel: '02 / 07',
        name: 'البيتزا',
        enName: 'PIZZAS',
        tileImage: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80',
        isPizzaTile: true,
      },
      {
        id: 'chicken-crepe',
        indexLabel: '03 / 07',
        name: 'كريب الدجاج',
        enName: 'CHICKEN CREPES',
        tileImage: 'menu/chicken/1.webp',
      },
      {
        id: 'meat-crepe',
        indexLabel: '04 / 07',
        name: 'كريب اللحوم',
        enName: 'MEAT CREPES',
        tileImage: 'menu/meat/3.webp',
      },
      {
        id: 'mix-crepe',
        indexLabel: '05 / 07',
        name: 'ميكس كريب',
        enName: 'MIX CREPES',
        tileImage: 'menu/mix/1.webp',
      },
      {
        id: 'new-mix',
        indexLabel: '06 / 07',
        name: 'جديد مستر كريب',
        enName: 'MR. CREPE SPECIALS',
        tileImage: 'menu/mega/5.webp',
      },
      {
        id: 'breakfast',
        indexLabel: '07 / 07',
        name: 'كريب فطار وجبن',
        enName: 'CHEESE & FRIES',
        tileImage: 'menu/cheese/1.webp',
      },
    ];

    return defs.map((d) => {
      const items = this.allItems.filter((i) => i.category === d.id);
      const minPrice = items.length > 0 ? Math.min(...items.map((i) => i.price)) : 0;
      return { ...d, items, minPrice };
    });
  });

  readonly categoryTiles = computed<CategoryTile[]>(() => {
    const regular = this.categorySections().map((s) => ({
      id: s.id,
      name: s.name,
      count: s.items.length,
      image: s.tileImage,
      isPizza: s.isPizzaTile,
    }));

    return [
      {
        id: 'offers',
        name: 'العروض',
        count: this.promoOffers.length,
        image: 'menu/chicken/6.webp',
        isLive: true,
      },
      ...regular,
    ];
  });

  ngOnInit(): void {
    this.route.queryParams.subscribe((params) => {
      if (params['category']) {
        const cat = params['category'];
        this.activeCategory.set(cat);
        setTimeout(() => this.scrollToCategory(cat), 160);
      }
    });
  }

  ngAfterViewInit(): void {
    this.updateScrollState();
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.updateScrollState();
  }

  private updateScrollState(): void {
    if (typeof window === 'undefined') return;

    const menuEl = document.getElementById('menu');
    if (menuEl) {
      const rect = menuEl.getBoundingClientRect();
      this.showStickyBar.set(window.scrollY > 420 && rect.top <= 130);
    }

    const scrollPosition = window.scrollY + 180;
    for (let i = this.categoryNavList.length - 1; i >= 0; i--) {
      const catId = this.categoryNavList[i].id;
      const sec = document.getElementById('category-' + catId);
      if (sec && sec.offsetTop <= scrollPosition) {
        if (this.activeCategory() !== catId) {
          this.activeCategory.set(catId);
          this.ensurePillInView(catId);
        }
        break;
      }
    }
  }

  private ensurePillInView(catId: string): void {
    const pill = document.getElementById('pill-' + catId);
    if (pill) {
      pill.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  }

  scrollToCategory(catId: string): void {
    this.activeCategory.set(catId);
    const el = document.getElementById('category-' + catId);
    if (el) {
      const yOffset = -142;
      const y = el.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  }

  scrollToMenu(): void {
    const el = document.getElementById('menu');
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 76;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  }

  openOfferCustomizer(offer: MenuItem): void {
    this.cartService.openCustomizer(offer);
  }

  quickAddOffer(event: Event, offer: MenuItem): void {
    event.stopPropagation();
    this.cartService.addToCart(offer, undefined, undefined, [], 1);
    this.addedOfferId.set(offer.id);
    setTimeout(() => {
      if (this.addedOfferId() === offer.id) {
        this.addedOfferId.set(null);
      }
    }, 950);
  }
}
