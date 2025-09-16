"use client";

import { useActionState, useEffect, useMemo } from "react";
import { useCart } from "@/contexts/CartContext";
import Link from "next/link";

type CheckoutActionState = {
  success?: boolean;
  orderId?: string;
  previewUrl?: string;
  error?: string;
};

export default function CheckoutClient({
  action,
}: {
  action: (
    prevState: CheckoutActionState,
    formData: FormData
  ) => Promise<CheckoutActionState>;
}) {
  const { cartItems, total, clearCart } = useCart();

  const serializedCart = useMemo(
    () =>
      JSON.stringify(
        cartItems.map(({ id, name, price, quantity }) => ({
          id,
          name,
          price,
          quantity,
        }))
      ),
    [cartItems]
  );

  const [state, formAction, pending] = useActionState(
    action,
    {} as CheckoutActionState
  );

  useEffect(() => {
    if (state?.success) {
      clearCart();
    }
  }, [state, clearCart]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
      <form
        action={formAction}
        className="bg-white rounded-lg shadow-sm p-6 lg:col-span-2"
      >
        <div className="grid grid-cols-1 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Name
            </label>
            <input
              type="text"
              required
              name="name"
              className="mt-1 block w-full p-2 border border-gray-300 rounded-md text-black"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              type="email"
              required
              name="email"
              className="mt-1 block w-full p-2 border border-gray-300 rounded-md text-black"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Contact No
            </label>
            <input
              type="tel"
              required
              name="contact"
              className="mt-1 block w-full p-2 border border-gray-300 rounded-md text-black"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Address
            </label>
            <textarea
              required
              name="address"
              className="mt-1 block w-full p-2 border border-gray-300 rounded-md text-black"
              rows={4}
            />
          </div>

          <input type="hidden" name="cart" value={serializedCart} />
          <input type="hidden" name="total" value={String(total)} />

          <button
            type="submit"
            disabled={pending}
            className="w-full bg-yellow-500 text-white py-3 px-4 rounded-lg font-medium hover:bg-yellow-600 transition-all duration-200 hover:scale-105 hover:shadow-lg disabled:opacity-60 cursor-pointer"
          >
            {pending ? "Placing Order..." : "Place Order"}
          </button>
          {(state?.success || state?.error) && (
            <div className="text-center text-sm text-gray-700">
              {state?.success ? (
                <>
                  <p>Order placed successfully! Order ID: {state.orderId}</p>
                  {typeof state.previewUrl === "string" && (
                    <p>
                      Email preview:{" "}
                      <Link
                        className="text-yellow-600 underline"
                        href={state.previewUrl}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Open
                      </Link>
                    </p>
                  )}
                </>
              ) : (
                <p>{state?.error}</p>
              )}
            </div>
          )}
        </div>
      </form>

      <div className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Order Summary
        </h2>
        {cartItems.length === 0 ? (
          <p className="text-gray-500">Your cart is empty.</p>
        ) : (
          <div className="space-y-4">
            {cartItems.map((item) => (
              <div key={item.id} className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-800">{item.name}</p>
                  <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                </div>
                <div className="text-gray-800 font-semibold">
                  ${(item.price * item.quantity).toFixed(2)}
                </div>
              </div>
            ))}
            <div className="border-t pt-4 flex items-center justify-between">
              <span className="font-semibold">Total</span>
              <span className="text-yellow-600 font-bold">
                ${total.toFixed(2)}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
