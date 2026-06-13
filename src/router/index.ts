import { createRouter, createWebHashHistory } from 'vue-router'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('../views/HomePage.vue'),
    },
    {
      path: '/era',
      name: 'eras',
      component: () => import('../views/TaxonomyListPage.vue'),
      props: { category: 'era' },
    },
    {
      path: '/era/:key',
      name: 'era',
      component: () => import('../views/CategoryPage.vue'),
      props: { category: 'era' },
    },
    {
      path: '/school',
      name: 'schools',
      component: () => import('../views/TaxonomyListPage.vue'),
      props: { category: 'school' },
    },
    {
      path: '/school/:key',
      name: 'school',
      component: () => import('../views/CategoryPage.vue'),
      props: { category: 'school' },
    },
    {
      path: '/region',
      name: 'regions',
      component: () => import('../views/GlobePage.vue'),
    },
    {
      path: '/region/list',
      name: 'region-list',
      component: () => import('../views/TaxonomyListPage.vue'),
      props: { category: 'region' },
    },
    {
      path: '/region/:key',
      name: 'region',
      component: () => import('../views/CategoryPage.vue'),
      props: { category: 'region' },
    },
    {
      path: '/philosopher/:id',
      name: 'philosopher',
      component: () => import('../views/PhilosopherDetail.vue'),
    },
    {
      path: '/work/:id',
      name: 'work',
      component: () => import('../views/WorkReading.vue'),
    },
    {
      path: '/concepts',
      name: 'concepts',
      component: () => import('../views/ConceptsPage.vue'),
    },
    {
      path: '/quotes',
      name: 'quotes',
      component: () => import('../views/QuotesPage.vue'),
    },
    {
      path: '/game',
      name: 'game',
      component: () => import('../views/GamePage.vue'),
    },
    {
      path: '/nobel',
      name: 'nobel',
      component: () => import('../views/NobelPage.vue'),
    },
    {
      path: '/search',
      name: 'search',
      component: () => import('../views/SearchPage.vue'),
    },
  ],
  scrollBehavior() {
    return { top: 0 }
  },
})

export default router
