import { createRouter } from 'vue-router'
import Home from '../pages/Home.vue'
import Photography from '../pages/Photography.vue'
import PhotographyCategory from '../pages/PhotographyCategory.vue'
import Web from '../pages/Web.vue'
import WebService from '../pages/WebService.vue'
import Management from '../pages/Management.vue'
import Portfolio from '../pages/Portfolio.vue'
import PortfolioProject from '../pages/PortfolioProject.vue'
import About from '../pages/About.vue'
import Contact from '../pages/Contact.vue'
import Privacy from '../pages/Privacy.vue'
import LocalLandingPage from '../pages/LocalLandingPage.vue'
import NotFound from '../pages/NotFound.vue'
import { markets } from '../data/markets'
import { photoCategories, webServices } from '../data/services'
import { publicProjects } from '../data/portfolio'

// Statične rute (bez dinamičkih parametara) — svaka se prerenderira u vlastiti HTML.
const routes = [
  { path: '/', name: 'home', component: Home },

  { path: '/fotografija', name: 'photography', component: Photography },
  ...photoCategories.map((c) => ({
    path: `/fotografija/${c.slug}`, name: `photo-${c.slug}`, component: PhotographyCategory, meta: { slug: c.slug },
  })),

  { path: '/web', name: 'web', component: Web },
  ...webServices.map((s) => ({
    path: `/web/${s.slug}`, name: `web-${s.slug}`, component: WebService, meta: { slug: s.slug },
  })),

  { path: '/upravljanje', name: 'management', component: Management },

  { path: '/portfolio', name: 'portfolio', component: Portfolio },
  ...publicProjects.map((p) => ({
    path: `/portfolio/${p.slug}`, name: `project-${p.slug}`, component: PortfolioProject, meta: { slug: p.slug },
  })),

  { path: '/o-nama', name: 'about', component: About },
  { path: '/kontakt', name: 'contact', component: Contact },
  { path: '/politika-privatnosti', name: 'privacy', component: Privacy },

  // Postojeće lokalne SEO stranice — URL-ovi ostaju isti
  ...Object.keys(markets).map((key) => ({
    path: `/${markets[key].slug}`, name: key, component: LocalLandingPage, meta: { marketKey: key },
  })),

  { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFound },
]

export function createAppRouter(history) {
  return createRouter({
    history,
    routes,
    scrollBehavior(to, from, savedPosition) {
      if (savedPosition) return savedPosition
      if (to.hash) return { el: to.hash, behavior: 'smooth' }
      // filtriranje portfolija mijenja samo query — ne skrolaj na vrh
      if (to.path === from.path) return false
      return { top: 0 }
    },
  })
}
