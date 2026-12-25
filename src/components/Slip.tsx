import { PRICE_USD } from '~/content/site'
import { useApp } from '~/lib/app'

/** The till slip from Mama Thandi's spaza. It is the price tag, the order summary and the receipt. */
export function Slip({ stamp, orderId }: { stamp?: string; orderId?: string }) {
  const { local, currency } = useApp()
  const localPrice = local(PRICE_USD)
  return (
    <div className="slip">
      <p className="slip-shop">Mama Thandi’s Spaza</p>
      <p className="slip-note">No credit. Don’t ask.</p>
      <dl>
        <div>
          <dt>Season One pre-order</dt>
          <dd>9.99</dd>
        </div>
        <div>
          <dt>Extended scenes</dt>
          <dd>incl.</dd>
        </div>
        <div className="slip-total">
          <dt>Total USD</dt>
          <dd>$9.99</dd>
        </div>
        {localPrice && (
          <div>
            <dt>About, in {currency}</dt>
            <dd>{localPrice}</dd>
          </div>
        )}
        {orderId && (
          <div>
            <dt>Order</dt>
            <dd>{orderId}</dd>
          </div>
        )}
      </dl>
      <p className="slip-note">
        {localPrice ? 'PayPal charges in US dollars. Your bank sets the final rate.' : 'PayPal charges in US dollars.'}
      </p>
      {stamp && <p className="slip-stamp">{stamp}</p>}
    </div>
  )
}
