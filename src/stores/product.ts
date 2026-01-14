import { defineStore } from 'pinia'
import axios from 'axios'

const API = 'http://localhost:3000'

export const useProductStore = defineStore('product', {
  state: () => ({
    groups: [] as any[],
    promotions: [] as any[],
    categories: [] as any[],
    products: [] as any[],
    loading: false,
    error: null as string | null,
  }),

  getters: {
    // 1) categories by group
    getCategoriesByGroup: (state) => {
      return (groupName: string) => {
        if (!groupName || groupName === 'All') return state.categories
        return state.categories.filter((c: any) => c.group === groupName)
      }
    },

    // 2) products by group
    getProductsByGroup: (state) => {
      return (groupName: string) => {
        if (!groupName || groupName === 'All') return state.products
        return state.products.filter((p: any) => p.group === groupName)
      }
    },

    // 3) products by categoryId
    getProductsByCategory: (state) => {
      return (categoryId: number) => {
        if (!categoryId) return state.products
        return state.products.filter((p: any) => Number(p.categoryId) === Number(categoryId))
      }
    },

    // 4) popular products
    getPopularProducts: (state) => {
      return state.products.filter((p: any) => Number(p.countSold) > 10)
    },
  },

  actions: {
    async fetchAll() {
      this.loading = true
      this.error = null

      try {
        // ✅ fetch required endpoints
        const [g, c, p] = await Promise.all([
          axios.get(`${API}/groups`),
          axios.get(`${API}/categories`),
          axios.get(`${API}/products`),
        ])

        this.groups = g.data
        this.categories = c.data
        this.products = p.data

        // ✅ promotions is OPTIONAL (don’t crash if missing)
        try {
          const pr = await axios.get(`${API}/promotions`)
          this.promotions = pr.data
        } catch {
          this.promotions = []
        }
      } catch (e: any) {
        console.log('FETCH ERROR:', e)
        this.error = e?.message || 'Failed to load data'
      } finally {
        this.loading = false
      }
    },
  },
})
