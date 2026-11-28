import {
  Component,
  inject,
  signal,
  computed,
  OnInit,
  AfterViewInit,
  OnDestroy,
  HostListener,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { MENU_ITEMS } from '../../data/menu.data';
import { MenuItem } from '../../models/food.model';
import { CartService } from '../../services/cart.service';
import { ProductCardComponent } from '../../components/product-card/product-card';

export interface MenuCategorySection {
  id: string;
  name: string;
  enName: string;
  icon: string;
  legend?: string;
  items: MenuItem[];
}

@Component({
  selector: 'app-menu',
  imports: [CommonModule, FormsModule, ProductCardComponent],
  templateUrl: './menu.html',
  styleUrl: './menu.scss',
})
export class MenuComponent implements OnInit, AfterViewInit, OnDestroy {
  protected readonly cartService = inject(CartService);
  private readonly route = inject(ActivatedRoute);

  readonly allItems = MENU_ITEMS;

  selectedCategory = signal<string>('all');
  activeCategory = signal<string>('offers');
  searchQuery = signal<string>('');
  sortBy = signal<string>('default');

  // أقسام منيو مستر كريب الرسمية المطابقة لمرجع التصميم
  readonly categoryNavList = [
    { id: 'offers', name: 'عروض' },
    { id: 'pizza', name: 'البيتزا' },
    { id: 'chicken-crepe', name: 'كريب الدجاج' },
    { id: 'meat-crepe', name: 'كريب اللحوم' },
    { id: 'mix-crepe', name: 'ميكس كريب' },
    { id: 'new-mix', name: 'جديد مستر كريب' },
    { id: 'breakfast', name: 'كريب فطار وجبن' },
    { id: 'sides', name: 'إضافات ومشروبات' },
  ];

  // العرض الرئيسي الأقوى لمستر كريب (كريب وبيتزا - بدون أي برجر)
  readonly heroOffer: MenuItem = {
    id: 'hero-box-mr-crepe',
    name: 'بوكس التوفير من مستر كريب (كريب & بيتزا)',
    arabicName: 'عرض التوفير الملكي',
    description: 'العرض الأقوى للصحاب واللمة! 3 كريب سوبر (كرانشي + بانيه + سجق) أو بيتزا مشكل مع باكيت بطاطس عائلي مقرمشة و2 صوص فاخر ولتر كولا ساقع.',
    price: 240,
    category: 'new-mix',
    categoryLabel: 'عروض',
    imageUrl: 'https://images.unsplash.com/photo-1561651823-34feb02250e4?auto=format&fit=crop&w=1200&q=80',
    badge: 'العرض الأقوى 🔥',
    prepTime: '20-25 دقيقة',
    isSpicy: false,
    rating: 4.9,
    reviewCount: 184,
    isPopular: true,
  };

  // كروت العروض الثلاثية (كريب وبيتزا فقط - بدون أي برجر)
  readonly promoOffers: MenuItem[] = [
    {
      id: 'offer-single-145',
      name: 'عرض 145 جنيه (أولد سكول كريب كومبو)',
      arabicName: 'كومبو التوفير الفردي',
      description: 'أولد سكول كريب كبير (كرانشي دجاج أو سجق) + بطاطس مقلية ذهبية + كانز كولا ساقع.',
      price: 145,
      category: 'chicken-crepe',
      categoryLabel: 'عروض',
      imageUrl: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=600&q=80',
      badge: 'عرض 145 جنيه',
      prepTime: '15 دقيقة',
      isSpicy: false,
      rating: 4.8,
      reviewCount: 94,
    },
    {
      id: 'offer-double-275',
      name: 'عرض 275 جنيه (دوبل كريب ميكس عائلي)',
      arabicName: 'عرض الصحاب المزدوج',
      description: '2 كريب جامبو سوبر ميكس من اختيارك (كرانشي + زنجر أو لحوم) + 2 بطاطس + 2 صوص.',
      price: 275,
      category: 'mix-crepe',
      categoryLabel: 'عروض',
      imageUrl: 'https://images.unsplash.com/photo-1561651823-34feb02250e4?auto=format&fit=crop&w=600&q=80',
      badge: 'عرض 275 جنيه',
      prepTime: '20 دقيقة',
      isSpicy: false,
      rating: 4.9,
      reviewCount: 112,
    },
    {
      id: 'offer-pizza-crepe-275',
      name: 'عرض 275 جنيه (بيتزا مشكل & كريب رانش)',
      arabicName: 'عرض اللمة السوبر',
      description: '1 بيتزا وسط مشكل جبن طبيعي + 1 كريب كرانشي رانش مقرمش + بطاطس + لتر كولا.',
      price: 275,
      category: 'pizza',
      categoryLabel: 'عروض',
      imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80',
      badge: 'عرض 275 جنيه',
      prepTime: '25 دقيقة',
      isSpicy: false,
      rating: 4.9,
      reviewCount: 135,
    },
  ];

  ngOnInit(): void {
    this.route.queryParams.subscribe((params) => {
      if (params['category']) {
        const cat = params['category'];
        this.selectedCategory.set(cat);
        this.activeCategory.set(cat);
        setTimeout(() => this.scrollToCategory(cat), 150);
      }
    });
  }

  ngAfterViewInit(): void {
    this.updateScrollspy();
  }

  ngOnDestroy(): void {}

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.updateScrollspy();
  }

  private updateScrollspy(): void {
    if (typeof window === 'undefined') return;

    const sections = this.categoryNavList.map((c) => document.getElementById('category-' + c.id));
    const scrollPosition = window.pageYOffset + 160;

    for (let i = sections.length - 1; i >= 0; i--) {
      const sec = sections[i];
      if (sec && sec.offsetTop <= scrollPosition) {
        const catId = this.categoryNavList[i].id;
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

  readonly categorySections = computed<MenuCategorySection[]>(() => {
    const query = this.searchQuery().trim().toLowerCase();
    const sort = this.sortBy();

    const filterAndSort = (items: MenuItem[]) => {
      let res = items;
      if (query) {
        res = res.filter(
          (i) =>
            i.name.toLowerCase().includes(query) ||
            (i.arabicName && i.arabicName.toLowerCase().includes(query)) ||
            i.description.toLowerCase().includes(query)
        );
      }
      if (sort === 'price-asc') {
        res = [...res].sort((a, b) => a.price - b.price);
      } else if (sort === 'price-desc') {
        res = [...res].sort((a, b) => b.price - a.price);
      }
      return res;
    };

    const sections: MenuCategorySection[] = [
      {
        id: 'pizza',
        name: 'البيتزا',
        enName: 'PIZZAS',
        icon: '🍕',
        legend: 'صغير • وسط • كبير : الأسعار بالجنيه',
        items: filterAndSort(this.allItems.filter((i) => i.category === 'pizza')),
      },
      {
        id: 'chicken-crepe',
        name: 'كريب الدجاج',
        enName: 'CHICKEN CREPES',
        icon: '🍗',
        legend: 'عجينة ذهبية مقرمشة بحشوات الدجاج',
        items: filterAndSort(this.allItems.filter((i) => i.category === 'chicken-crepe')),
      },
      {
        id: 'meat-crepe',
        name: 'كريب اللحوم',
        enName: 'MEAT CREPES',
        icon: '🥩',
        legend: 'سجق، بسطرمة، برجر، فاهيتا، بيف وسوسيس',
        items: filterAndSort(this.allItems.filter((i) => i.category === 'meat-crepe')),
      },
      {
        id: 'mix-crepe',
        name: 'ميكس كريب',
        enName: 'MIX CREPES',
        icon: '🌯',
        legend: 'أهلاوي، زملكاوي، الجنزوري، أبو تريكة...',
        items: filterAndSort(this.allItems.filter((i) => i.category === 'mix-crepe')),
      },
      {
        id: 'new-mix',
        name: 'جديد مستر كريب',
        enName: 'MR. CREPE SPECIALS',
        icon: '✨',
        legend: 'مهند، الوحش، Mr X، باظظ خالص، القاضية ممكن...',
        items: filterAndSort(this.allItems.filter((i) => i.category === 'new-mix')),
      },
      {
        id: 'breakfast',
        name: 'كريب فطار وجبن',
        enName: 'BREAKFAST & CHEESE',
        icon: '🍳',
        legend: 'كريب بطاطس، كريب ميكس جبن',
        items: filterAndSort(this.allItems.filter((i) => i.category === 'breakfast')),
      },
      {
        id: 'sides',
        name: 'إضافات ومشروبات',
        enName: 'SIDES & DRINKS',
        icon: '🍟',
        legend: 'بطاطس مقرمشة، كانز وبيبسي لتر',
        items: filterAndSort(this.allItems.filter((i) => i.category === 'sides')),
      },
    ];

    const sel = this.selectedCategory();
    if (sel !== 'all') {
      return sections.filter((s) => s.id === sel);
    }

    return sections.filter((s) => s.items.length > 0);
  });

  readonly totalFoundCount = computed(() => {
    return this.categorySections().reduce((acc, s) => acc + s.items.length, 0);
  });

  scrollToCategory(catId: string): void {
    this.activeCategory.set(catId);
    this.selectedCategory.set('all');

    const el = document.getElementById('category-' + catId);
    if (el) {
      const yOffset = -148; // 80px fixed header + ~68px sticky category bar
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  }

  addOfferToCart(offer: MenuItem): void {
    this.cartService.addToCart(offer);
    this.cartService.isDrawerOpen.set(true);
  }

  showAllSections(): void {
    this.selectedCategory.set('all');
    this.searchQuery.set('');
  }

  orderVipItem(): void {
    const vip = this.allItems.find((i) => i.id === 'crepe-vip-order');
    if (vip) {
      this.cartService.openCustomizer(vip);
    }
  }
}
