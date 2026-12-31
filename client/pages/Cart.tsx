import { Link } from "react-router-dom";
import { CaretDownIcon } from "@/components/shop/icons";
import { Button } from "@/components/ui/button";
import { useShop } from "@/context/shop";
import { cn } from "@/lib/utils";

const columns = "md:grid md:grid-cols-[472fr_220fr_220fr_198fr] md:items-center";

export default function Cart() {
  const { cart, setQuantity } = useShop();
  const total = cart.reduce((sum, l) => sum + l.product.price * l.quantity, 0);

  return (
    <div className="mx-auto max-w-[1158px] px-4 pb-[104px] pt-[59px] sm:px-6">
      <div className="text-center">
        <h1 className="text-2xl leading-10">Cart</h1>
        <p className="mx-auto mt-[7px] max-w-[390px] leading-6">
          Purchase one more item of the sale products and receive free shipping! *Automatically applied on the next page
        </p>
      </div>

      {cart.length === 0 ? (
        <div className="mt-12 flex flex-col items-center gap-6">
          <p className="text-base">Your cart is empty.</p>
          <Button asChild variant="outline" size="cta">
            <Link to="/shop">Continue shopping</Link>
          </Button>
        </div>
      ) : (
        <>
          <div aria-hidden="true" className={cn("mt-[47px] hidden border-b border-sand-300 pb-1 text-[13px] uppercase tracking-[0.02em]", columns)}>
            <span>Cart</span>
            <span>Price</span>
            <span>Quantity</span>
            <span>Sub-total</span>
          </div>
          <ul className="mt-8 md:mt-0">
            {cart.map(({ product, quantity }) => (
              <li key={product.id} className={cn("flex flex-wrap items-center justify-between gap-4 border-b border-sand-300 py-5 md:h-[108px] md:gap-0 md:py-0", columns)}>
                <div className="flex w-full items-center gap-3 md:w-auto">
                  <img src={product.image} alt="" className="size-16 shrink-0 object-contain mix-blend-multiply" />
                  <div className="space-y-1">
                    <h2 className="text-base font-bold">
                      <Link to={`/shop/${product.id}`}>{product.name}</Link>
                    </h2>
                    <p>{product.size}</p>
                  </div>
                </div>
                <p className="text-base">
                  <span className="sr-only">Price </span>${product.price}
                </p>
                <div className="relative w-[94px]">
                  <select
                    value={quantity}
                    onChange={(e) => setQuantity(product.id, Number(e.target.value))}
                    aria-label={`Quantity of ${product.name}`}
                    className="h-[46px] w-full appearance-none border border-sand-300 bg-transparent pl-4 text-sm"
                  >
                    {Array.from({ length: Math.max(10, quantity) }, (_, i) => (
                      <option key={i} value={i + 1}>{i + 1}</option>
                    ))}
                    <option value={0}>Remove</option>
                  </select>
                  <CaretDownIcon className="pointer-events-none absolute right-[18px] top-3 size-[22px] [&_path]:[stroke-width:0.65]" />
                </div>
                <p className="text-base">
                  <span className="sr-only">Sub-total </span>${product.price * quantity}
                </p>
              </li>
            ))}
          </ul>

          <div className="ml-auto mt-11 w-full md:w-[420px]">
            <div className="flex justify-between text-2xl leading-8">
              <span>Total</span>
              <span>${total}</span>
            </div>
            <p className="mb-[7px] mt-2.5 text-right text-[11px] tracking-[0.02em]">
              Shipping Fee will be calculated at the time of purchase
            </p>
            <Button asChild size="cta" className="h-16 w-full">
              <Link to="/account">Checkout</Link>
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
