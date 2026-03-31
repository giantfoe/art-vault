"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "./page.module.css";
import Image from "next/image";
import { artworks, getArtistById } from "@/data/artworks";

export default function CheckoutPage() {
  const [step, setStep] = useState(1);
  const [shippingMethod, setShippingMethod] = useState("domestic");
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [isProcessing, setIsProcessing] = useState(false);

  // Mock data for MVP
  const cartItems = [
    artworks.find(a => a.id === "art-1"),
    artworks.find(a => a.id === "art-4")
  ].filter(Boolean);

  const subtotal = cartItems.reduce((acc, item) => acc + item.price, 0);
  
  const shippingCosts = {
    domestic: 15,
    regional: 45,
    international: 120
  };
  
  const shippingCost = shippingCosts[shippingMethod];
  const total = subtotal + shippingCost;

  const handleNextStep = (e) => {
    e.preventDefault();
    setStep(step + 1);
  };

  const handleComplete = async (e) => {
    e.preventDefault();
    setIsProcessing(true);
    // Simulate payment processing
    await new Promise((r) => setTimeout(r, 2000));
    setIsProcessing(false);
    setStep(3); // Show success state
  };

  return (
    <div className={`container ${styles.checkoutContainer}`}>
      <div className={styles.checkoutLayout}>
        
        <div className={styles.checkoutForm}>
          <div className={styles.formHeader}>
            <h1 className="display-sm text-primary">Checkout</h1>
            <div className={styles.stepsIndicator}>
              <span className={step >= 1 ? styles.activeStep : ""}>1. Shipping</span>
              <span className={styles.stepDivider}></span>
              <span className={step >= 2 ? styles.activeStep : ""}>2. Payment</span>
            </div>
          </div>

          <form onSubmit={step === 1 ? handleNextStep : handleComplete}>
            {step === 1 && (
              <div className={styles.stepContent}>
                <h2 className="title-lg text-primary">Contact Information</h2>
                <div className={styles.formGrid}>
                  <div className={styles.formGroup}>
                    <input type="email" placeholder="Email" className="input-field" required />
                  </div>
                  <div className={styles.formGroup}>
                    <input type="tel" placeholder="Phone Number" className="input-field" required />
                  </div>
                </div>

                <h2 className="title-lg text-primary">Shipping Address</h2>
                <div className={styles.formGrid}>
                  <div className={styles.formGroup}>
                    <input type="text" placeholder="First Name" className="input-field" required />
                  </div>
                  <div className={styles.formGroup}>
                    <input type="text" placeholder="Last Name" className="input-field" required />
                  </div>
                  <div className={`${styles.formGroup} ${styles.fullWidth}`}>
                    <input type="text" placeholder="Address line 1" className="input-field" required />
                  </div>
                  <div className={`${styles.formGroup} ${styles.fullWidth}`}>
                    <input type="text" placeholder="Address line 2 (Optional)" className="input-field" />
                  </div>
                  <div className={styles.formGroup}>
                    <input type="text" placeholder="City" className="input-field" required />
                  </div>
                  <div className={styles.formGroup}>
                    <input type="text" placeholder="Postal Code" className="input-field" required />
                  </div>
                  <div className={`${styles.formGroup} ${styles.fullWidth}`}>
                    <select className="input-field" required defaultValue="SL">
                      <option value="SL">Sierra Leone</option>
                      <option value="US">United States</option>
                      <option value="GB">United Kingdom</option>
                      <option value="NG">Nigeria</option>
                      <option value="GH">Ghana</option>
                    </select>
                  </div>
                </div>

                <h2 className="title-lg text-primary">Shipping Method</h2>
                <div className={styles.shippingMethods}>
                  <label className={`${styles.methodCard} ${shippingMethod === "domestic" ? styles.selectedMethod : ""}`}>
                    <input 
                      type="radio" 
                      name="shipping" 
                      value="domestic" 
                      checked={shippingMethod === "domestic"}
                      onChange={() => setShippingMethod("domestic")}
                      className="sr-only"
                    />
                    <div className={styles.methodDetails}>
                      <span className="title-sm fw-600">Domestic (Sierra Leone)</span>
                      <span className="body-sm text-muted">3-5 business days</span>
                    </div>
                    <span className="title-sm">${shippingCosts.domestic}</span>
                  </label>
                  
                  <label className={`${styles.methodCard} ${shippingMethod === "regional" ? styles.selectedMethod : ""}`}>
                    <input 
                      type="radio" 
                      name="shipping" 
                      value="regional" 
                      checked={shippingMethod === "regional"}
                      onChange={() => setShippingMethod("regional")}
                      className="sr-only"
                    />
                    <div className={styles.methodDetails}>
                      <span className="title-sm fw-600">Regional (West Africa)</span>
                      <span className="body-sm text-muted">7-10 business days</span>
                    </div>
                    <span className="title-sm">${shippingCosts.regional}</span>
                  </label>

                  <label className={`${styles.methodCard} ${shippingMethod === "international" ? styles.selectedMethod : ""}`}>
                    <input 
                      type="radio" 
                      name="shipping" 
                      value="international" 
                      checked={shippingMethod === "international"}
                      onChange={() => setShippingMethod("international")}
                      className="sr-only"
                    />
                    <div className={styles.methodDetails}>
                      <span className="title-sm fw-600">International (ROW)</span>
                      <span className="body-sm text-muted">10-15 business days</span>
                    </div>
                    <span className="title-sm">${shippingCosts.international}</span>
                  </label>
                </div>

                <button type="submit" className={`btn btn-primary ${styles.actionBtn}`}>
                  Continue to Payment
                </button>
              </div>
            )}

            {step === 2 && (
              <div className={styles.stepContent}>
                <div className={styles.summaryBox}>
                  <div className={styles.summaryBoxRow}>
                    <span className="body-sm text-muted">Contact</span>
                    <span className="body-md">user@example.com</span>
                    <button type="button" onClick={() => setStep(1)} className={styles.editText}>Edit</button>
                  </div>
                  <div className={styles.summaryBoxRow}>
                    <span className="body-sm text-muted">Ship to</span>
                    <span className="body-md">123 Lumley Beach Rd, Freetown, Sierra Leone</span>
                    <button type="button" onClick={() => setStep(1)} className={styles.editText}>Edit</button>
                  </div>
                  <div className={styles.summaryBoxRow}>
                    <span className="body-sm text-muted">Method</span>
                    <span className="body-md">{shippingMethod.charAt(0).toUpperCase() + shippingMethod.slice(1)} Shipping</span>
                    <button type="button" onClick={() => setStep(1)} className={styles.editText}>Edit</button>
                  </div>
                </div>

                <h2 className="title-lg text-primary">Payment</h2>
                <p className="body-md text-muted">All transactions are secure and encrypted.</p>
                
                <div className={styles.paymentMethods}>
                  <label className={`${styles.paymentCard} ${paymentMethod === "card" ? styles.selectedMethod : ""}`}>
                    <input 
                      type="radio" 
                      name="payment" 
                      value="card" 
                      checked={paymentMethod === "card"}
                      onChange={() => setPaymentMethod("card")}
                      className="sr-only"
                    />
                    <span className="title-sm fw-600">Credit / Debit Card (Stripe)</span>
                    {paymentMethod === "card" && (
                      <div className={styles.mockPaymentForm}>
                        <div className={styles.formGroup}>
                          <input type="text" placeholder="Card number" className="input-field" required />
                        </div>
                        <div className={styles.formGrid}>
                          <div className={styles.formGroup}>
                            <input type="text" placeholder="Expiration date (MM/YY)" className="input-field" required />
                          </div>
                          <div className={styles.formGroup}>
                            <input type="text" placeholder="Security code (CVC)" className="input-field" required />
                          </div>
                        </div>
                        <div className={styles.formGroup}>
                          <input type="text" placeholder="Name on card" className="input-field" required />
                        </div>
                      </div>
                    )}
                  </label>
                  
                  <label className={`${styles.paymentCard} ${paymentMethod === "mobile" ? styles.selectedMethod : ""}`}>
                    <input 
                      type="radio" 
                      name="payment" 
                      value="mobile" 
                      checked={paymentMethod === "mobile"}
                      onChange={() => setPaymentMethod("mobile")}
                      className="sr-only"
                    />
                    <span className="title-sm fw-600">Mobile Money (Flutterwave)</span>
                    {paymentMethod === "mobile" && (
                      <div className={styles.mockPaymentForm}>
                        <p className="body-sm text-muted">Available for Sierra Leone, Ghana, Nigeria</p>
                        <div className={styles.formGroup}>
                          <input type="tel" placeholder="Mobile Money Number" className="input-field" required />
                        </div>
                        <div className={styles.formGroup}>
                          <select className="input-field" required>
                            <option value="">Select Provider</option>
                            <option value="orange">Orange Money</option>
                            <option value="africell">Afrimoney</option>
                            <option value="mtn">MTN MoMo</option>
                          </select>
                        </div>
                      </div>
                    )}
                  </label>
                </div>

                <div className={styles.actionButtons}>
                  <button type="button" onClick={() => setStep(1)} className={styles.backBtn}>
                    Return to Shipping
                  </button>
                  <button type="submit" className={`btn btn-primary ${styles.actionBtn}`} disabled={isProcessing}>
                    {isProcessing ? "Processing Payment..." : `Pay $${total}`}
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className={styles.stepContent} style={{ textAlign: "center", padding: "var(--space-12) var(--space-6)" }}>
                <div style={{ fontSize: "3rem", marginBottom: "var(--space-4)" }}>✓</div>
                <h2 className="display-sm text-primary" style={{ marginBottom: "var(--space-3)" }}>Order Confirmed!</h2>
                <p className="body-lg text-muted" style={{ marginBottom: "var(--space-2)", maxWidth: "420px", margin: "0 auto var(--space-6)" }}>
                  Thank you for your purchase. Your order has been placed and you will receive a confirmation email shortly.
                </p>
                <p className="body-md" style={{ marginBottom: "var(--space-8)" }}>
                  <strong>Order #AV-{Math.random().toString(36).substring(2, 8).toUpperCase()}</strong>
                </p>
                <Link href="/marketplace" className="btn btn-primary">
                  Continue Shopping
                </Link>
              </div>
            )}
          </form>
        </div>

        <div className={styles.orderPanel}>
          <div className={styles.orderSummary}>
            <h2 className="title-lg text-primary">Order Summary</h2>
            
            <div className={styles.summaryItems}>
              {cartItems.map((item) => (
                <div key={item.id} className={styles.summaryItem}>
                  <div className={styles.itemImageWrapper}>
                    <Image
                      src={item.images[0]}
                      alt={item.title}
                      fill
                      className={styles.itemImage}
                      sizes="80px"
                    />
                  </div>
                  <div className={styles.itemDetails}>
                    <h3 className="body-lg fw-600 text-primary">{item.title}</h3>
                    <p className="body-sm text-muted">{getArtistById(item.artistId)?.name}</p>
                  </div>
                  <div className={styles.itemPrice}>
                    ${item.price}
                  </div>
                </div>
              ))}
            </div>

            <div className={styles.summaryDivider}></div>

            <div className={styles.totalsGroup}>
              <div className={styles.summaryRow}>
                <span className="body-md text-muted">Subtotal</span>
                <span className="body-md">${subtotal}</span>
              </div>
              <div className={styles.summaryRow}>
                <span className="body-md text-muted">Shipping</span>
                <span className="body-md">${shippingCost}</span>
              </div>
            </div>

            <div className={styles.summaryDivider}></div>
            
            <div className={styles.summaryRow}>
              <span className="title-md fw-600 text-primary">Total</span>
              <span className="title-md fw-600 text-primary">${total}</span>
            </div>
            <p className="body-sm text-muted" style={{textAlign: "right", marginTop: "4px"}}>
              SLL {(total * 24000).toLocaleString()} (Approx)
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
