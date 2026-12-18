import { createRouter } from 'vue-router'
import Home from '../pages/Home.vue'
import { markets } from '../data/markets'
import { photoCategories, webServices } from '../data/services'
import { publicProjects } from '../data/portfolio'

// Stranice se učitavaju lijeno (manji početni JS). Prerender dodaje modulepreload i CSS
// za stranicu koja se prikazuje, pa nema čekanja ni treperenja pri hidrataciji.
const Photography = () => import('../pages/Photography.vue')
const PhotographyCategory = () => import('../pages/PhotographyCategory.vue')
const Services = () => import('../pages/Services.vue')
const Web = () => import('../pages/Web.vue')
const WebService = () => import('../pages/WebService.vue')
const Management = () => import('../pages/Management.vue')
const Pricing = () => import('../pages/Pricing.vue')
const Portfolio = () => import('../pages/Portfolio.vue')
const PortfolioProject = () => import('../pages/PortfolioProject.vue')
const About = () => import('../pages/About.vue')
const Contact = () => import('../pages/Contact.vue')
const Privacy = () => import('../pages/Privacy.vue')
const LocalLandingPage = () => import('../pages/LocalLandingPage.vue')
const NotFound = () => import('../pages/NotFound.vue')

// Statične rute (bez dinamičkih parametara) — svaka se prerenderira u vlastiti HTML.
const routes = [
  { path: '/', name: 'home', component: Home },

  { path: '/fotografija', name: 'photography', component: Photography },
  ...photoCategories.map((c) => ({
    path: `/fotografija/${c.slug}`, name: `photo-${c.slug}`, component: PhotographyCategory, meta: { slug: c.slug },
  })),

  { path: '/usluge', name: 'services', component: Services },
  { path: '/web', name: 'web', component: Web },
  ...webServices.map((s) => ({
    path: `/web/${s.slug}`, name: `web-${s.slug}`, component: WebService, meta: { slug: s.slug },
  })),

  { path: '/upravljanje', name: 'management', component: Management },
  { path: '/cjenik', name: 'pricing', component: Pricing },

  { path: '/portfolio', name: 'portfolio', component: Portfolio },
  ...publicProjects.map((p) => ({
    path: `/portfolio/${p.slug}`, name: `project-${p.slug}`, component: PortfolioProject, meta: { slug: p.slug },
  })),

  { path: '/o-nama', name: 'about', component: About },
  { path: '/kontakt', name: 'contact', component: Contact },
  { path: '/politika-privatnosti', name: 'privacy', component: Privacy },
  { path: '/qr-cjenici', name: 'qr-menus', component: () => import('../pages/QrMenus.vue') },

  // Postojeće lokalne SEO stranice — URL-ovi ostaju isti
  ...Object.keys(markets).map((key) => ({
    path: `/${markets[key].slug}`, name: key, component: LocalLandingPage, meta: { marketKey: key },
  })),

  // ── Admin (samo klijentski render, učitava se lijeno; nije u sitemapu, noindex) ──
  { path: '/admin/prijava', name: 'admin-login', component: () => import('../admin/AdminLogin.vue'), meta: { bare: true } },
  { path: '/admin/nova-lozinka', name: 'admin-reset', component: () => import('../admin/AdminResetPassword.vue'), meta: { bare: true } },
  {
    path: '/admin',
    component: () => import('../admin/AdminLayout.vue'),
    meta: { bare: true, requiresAdmin: true },
    children: [
      { path: '', redirect: '/admin/kalendar' },
      { path: 'kalendar', name: 'admin-calendar', component: () => import('../admin/AdminCalendar.vue') },
      { path: 'galerije', name: 'admin-galleries', component: () => import('../admin/AdminGalleries.vue') },
      { path: 'galerije/:id', name: 'admin-gallery', component: () => import('../admin/AdminGallery.vue') },
      { path: 'cjenici', name: 'admin-menus', component: () => import('../admin/AdminMenus.vue') },
      { path: 'cjenici/:id', name: 'admin-menu', component: () => import('../admin/AdminMenu.vue') },
      { path: 'cijene', name: 'admin-pricing', component: () => import('../admin/AdminPricing.vue') },
      { path: 'postavke', name: 'admin-settings', component: () => import('../admin/AdminSettings.vue') },
    ],
  },

  // ── Galerija za klijente — pristup samo s tajnim linkom ──
  { path: '/galerija/:token', name: 'client-gallery', component: () => import('../pages/ClientGallery.vue'), meta: { bare: true } },

  // ── QR cjenici kafića — javni (webvizija.com/meni/<adresa>) ──
  { path: '/meni/:slug', name: 'menu', component: () => import('../pages/MenuPage.vue'), meta: { bare: true } },

  { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFound },
]

export function createAppRouter(history) {
  const router = createRouter({
    history,
    routes,
    scrollBehavior(to, from, savedPosition) {
      if (savedPosition) return savedPosition
      if (/^#[A-Za-z][\w-]*$/.test(to.hash)) return { el: to.hash, behavior: 'smooth' }
      // filtriranje portfolija mijenja samo query — ne skrolaj na vrh
      if (to.path === from.path) return false
      return { top: 0 }
    },
  })

  // Zaštita admin ruta (samo u pregledniku — admin se nikad ne prerenderira)
  if (!import.meta.env.SSR) {
    router.beforeEach(async (to) => {
      if (!to.matched.some((r) => r.meta.requiresAdmin)) return true
      const { auth, initAuth } = await import('../composables/useAuth')
      try { await initAuth() } catch { /* nije podešeno ili nema mreže → na prijavu */ }
      if (auth.session && auth.isAdmin) return true
      return { name: 'admin-login', query: { next: to.fullPath } }
    })
  }

  return router
}
