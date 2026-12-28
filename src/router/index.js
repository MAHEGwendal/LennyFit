import { createMemoryHistory, createRouter, createWebHistory } from 'vue-router'
import Home from '@/views/Home.vue'
import Presentation from '@/views/Presentation.vue'
import Propositions from '@/views/Propositions.vue'
import Formules from '@/views/Formules.vue'
import Contact from '@/views/Contact.vue'
import Confi from '@/views/Confi.vue'
import Mentions from '@/views/Mentions.vue'
import Faq from '@/views/Faq.vue'
import CookiesView from '@/views/CookiesView.vue'
import NotFound from '@/views/NotFound.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: Home,
    meta: {
      title: 'Coach sportif à Nantes et en ligne | LennyFit',
      description: 'Coach sportif diplômé à Nantes : perte de poids, prise de masse, callisthénie, activité physique adaptée. Suivi individuel en présentiel ou 100% en ligne.'
    }
  },
  {
    path: '/Presentation',
    name: 'Presentation',
    component: Presentation,
    meta: {
      title: 'Lenny Briey, coach sportif diplômé à Nantes | LennyFit',
      description: 'Découvrez Lenny Briey, coach sportif à Nantes titulaire de deux BPJEPS Activités de la Forme, spécialisé en préparation physique et en coaching santé.'
    }
  },
  {
    path: '/Propositions',
    name: 'Propositions',
    component: Propositions,
    meta: {
      title: 'Perte de poids, musculation, callisthénie à Nantes | LennyFit',
      description: 'Perte de poids, activité physique adaptée, renforcement, prise de masse, callisthénie et sports de force : un coaching adapté, à Nantes ou en ligne.'
    }
  },
  {
    path: '/Formules',
    name: 'Formules',
    component: Formules,
    meta: {
      title: 'Tarifs coaching sportif à Nantes et en ligne | LennyFit',
      description: 'Tarifs du coaching sportif LennyFit : séance en présentiel à Nantes à 50 €, carnets de 4 ou 8 séances, programme en ligne dès 50 € les 4 semaines.'
    }
  },
  {
    path: '/Contact',
    name: 'Contact',
    component: Contact,
    meta: {
      title: 'Contacter un coach sportif à Nantes | LennyFit',
      description: 'Contactez Lenny, coach sportif à Nantes et Saint-Herblain : téléphone, e-mail, adresse et horaires de disponibilité du mardi au samedi.'
    }
  },
  {
    path: '/Politique-Confidentialites',
    name: 'Politique-Confidentialites',
    component: Confi,
    meta: {
      title: 'Politique de confidentialité | LennyFit',
      description: 'Comment LennyFit collecte, utilise et protège vos données personnelles, et comment exercer vos droits.'
    }
  },
  {
    path: '/Mentions-Legales',
    name: 'Mentions-Legales',
    component: Mentions,
    meta: {
      title: 'Mentions légales | LennyFit',
      description: "Mentions légales du site LennyFit : éditeur, directeur de la publication, hébergeur et conditions d'utilisation."
    }
  },
  {
    path: '/FAQ',
    name: 'FAQ',
    component: Faq,
    meta: {
      title: 'FAQ coaching sportif à Nantes et en ligne | LennyFit',
      description: 'Lieux des séances à Nantes, déroulement du coaching à distance, fréquence, séances en duo, alimentation : les réponses à vos questions avant de commencer.'
    }
  },
  {
    path: '/Cookies',
    name: 'Cookies',
    component: CookiesView,
    meta: {
      title: 'Gestion des cookies | LennyFit',
      description: 'Liste des cookies utilisés sur le site LennyFit et gestion de votre consentement.'
    }
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: NotFound,
    meta: {
      title: 'Page introuvable | LennyFit',
      description: "Cette page n'existe pas ou a été déplacée."
    }
  }
]

const router = createRouter({
  history: import.meta.env.SSR
    ? createMemoryHistory()
    : createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})

export default router
