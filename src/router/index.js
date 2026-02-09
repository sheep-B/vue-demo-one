import { createRouter, createWebHistory } from 'vue-router'
import compositionApi from '@/pages/compositionApi.vue'
import optionsApi from '@/pages/optionsApi.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path:'/compositionApi',
      name:'compositionApi',
      component:compositionApi
    },
    {
      path:'/optionsApi',
      name:'optionsApi',
      component:optionsApi
    },
    {
      path:'/',
      name:'index',
      component:() => import('@/pages/index.vue')
    },
    {
      path: '/parent-child-options',
      name: 'ParentChildOptions',
      component: () => import('@/pages/parent-child-options.vue')
    },
    {
      path: '/parent-child-composition',
      name: 'ParentChildComposition',
      component: () => import('@/pages/parent-child-composition.vue')
    },
    {
      path: '/sibling-options',
      name: 'SiblingOptions',
      component: () => import('@/components/options/ParentSiblingOptions.vue')
    },
    {
      path: '/sibling-composition',
      name: 'SiblingComposition',
      component: () => import('@/components/composition/ParentSiblingComposition.vue')
    },
    {
      path: '/generations-options',
      name: 'generationsOptions',
      component: () => import('@/components/options/GrandparentOptions.vue')
    },
    {
      path: '/generations-composition',
      name: 'generationsComposition',
      component: () => import('@/components/composition/Grandparent.vue')
    }
  ],
})

export default router
