import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import { MenuComponent } from './pages/menu/menu';
import { OffersComponent } from './pages/offers/offers';
import { CheckoutComponent } from './pages/checkout/checkout';
import { ContactComponent } from './pages/contact/contact';

export const routes: Routes = [
  // الصفحة الأولى هي قائمة الطعام (المنيو) مباشرة لتسريع وتسهيل طلب العميل
  { path: '', component: MenuComponent, title: 'قائمة الطعام والوجبات | MR. CREPE' },
  { path: 'menu', redirectTo: '', pathMatch: 'full' },
  { path: 'home', component: HomeComponent, title: 'عن مستر كريب | MR. CREPE' },
  { path: 'offers', component: OffersComponent, title: 'عروض التوفير وبوكسات اللمة | MR. CREPE' },
  { path: 'checkout', component: CheckoutComponent, title: 'إتمام الطلب والدفع عند الاستلام | MR. CREPE' },
  { path: 'contact', component: ContactComponent, title: 'الفروع والاتصال | MR. CREPE' },
  { path: '**', redirectTo: '' },
];
