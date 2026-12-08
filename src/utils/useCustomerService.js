import { ref } from 'vue'
import {
  buildCustomerServiceUrl,
  fetchSupportStaffUrl,
} from '@/utils/customerService'

export function useCustomerService() {
  let loading = null

  async function loadSupportStaffUrl() {
    if (!loading) {
      loading = fetchSupportStaffUrl()
        .catch(() => '')
        .finally(() => {
          loading = null
        })
    }
    return loading
  }

  const customerServiceUrl = ref('')

  async function openCustomerService(e) {
    e?.preventDefault?.()
    const raw = await loadSupportStaffUrl()
    const href = buildCustomerServiceUrl(raw)
    if (!href) return
    customerServiceUrl.value = href
  }

  function closeCustomerService() {
    customerServiceUrl.value = ''
  }

  return { openCustomerService, closeCustomerService, customerServiceUrl }
}
