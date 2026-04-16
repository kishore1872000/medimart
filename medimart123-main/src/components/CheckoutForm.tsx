import React, { useState } from "react";
import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import axios from "axios";

interface CheckoutFormProps {
    amount: number;
    onSuccess: () => void;
}

export const CheckoutForm = ({ amount, onSuccess }: CheckoutFormProps) => {
    const stripe = useStripe();
    const elements = useElements();
    const [error, setError] = useState<string | null>(null);
    const [processing, setProcessing] = useState(false);

    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();

        if (!stripe || !elements) {
            return;
        }

        setProcessing(true);
        setError(null);

        try {
            const { data } = await axios.post(
                "http://localhost:5000/create-payment-intent",
                { amount }
            );

            const cardElement = elements.getElement(CardElement);
            if (!cardElement) throw new Error("Card element not found");

            // Step 1: Confirm payment WITHOUT auto-handling actions (no page redirect)
            const result = await stripe.confirmCardPayment(data.clientSecret, {
                payment_method: {
                    card: cardElement as any,
                },
            }, {
                handleActions: false,  // Prevents Stripe from auto-redirecting the page
            });

            if (result.error) {
                setError(result.error.message || "An error occurred");
                return;
            }

            // Step 2: If 3D Secure is required, show it in a modal (no page redirect)
            if (result.paymentIntent?.status === "requires_action") {
                const actionResult = await stripe.handleCardAction(data.clientSecret);
                if (actionResult.error) {
                    setError(actionResult.error.message || "3D Secure authentication failed");
                    return;
                }
            }

            // Step 3: Payment succeeded — navigate to SuccessPage and STAY there
            onSuccess();
        } catch (err: any) {
            setError(err.message || "Payment failed");
        } finally {
            setProcessing(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div className="p-4 bg-white border border-slate-200 rounded-xl">
                <CardElement options={{
                    hidePostalCode: true,
                    style: {
                        base: {
                            fontSize: '16px',
                            color: '#424770',
                            '::placeholder': {
                                color: '#aab7c4',
                            },
                        },
                        invalid: {
                            color: '#9e2146',
                        },
                    },
                }} />
            </div>
            {error && <div className="text-red-500 text-sm font-medium">{error}</div>}
            <button
                type="submit"
                disabled={!stripe || processing}
                className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-100 flex items-center justify-center gap-2 disabled:opacity-50"
            >
                {processing ? "Processing..." : `Pay $${amount.toFixed(2)}`}
            </button>
        </form>
    );
};
