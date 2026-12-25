interface ButtonActions {
  restart: () => void
}

interface PayPalNamespace {
  Buttons: (options: {
    style?: Record<string, string | number>
    createOrder: () => Promise<string>
    onApprove: (data: { orderID: string }, actions: ButtonActions) => Promise<void>
    onCancel: () => void
    onError: (error: unknown) => void
  }) => { render: (target: HTMLElement) => Promise<void>; close: () => Promise<void> }
}

let loading: Promise<PayPalNamespace> | null = null

/** Loads PayPal's script the first time checkout opens, not before. */
export function loadPayPal(clientId: string) {
  loading ??= new Promise<PayPalNamespace>((resolve, reject) => {
    const script = document.createElement('script')
    script.src = `https://www.paypal.com/sdk/js?${new URLSearchParams({
      'client-id': clientId,
      currency: 'USD',
      intent: 'capture',
      components: 'buttons',
    })}`
    script.onload = () => {
      const paypal = (window as unknown as { paypal?: PayPalNamespace }).paypal
      if (paypal) resolve(paypal)
      else reject(new Error('PayPal did not start'))
    }
    script.onerror = () => {
      script.remove()
      reject(new Error('PayPal did not load'))
    }
    document.head.append(script)
  }).catch((error) => {
    loading = null
    throw error
  })
  return loading
}
