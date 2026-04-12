import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useMemo, useState } from "react";
import { menuItems } from "../src/data/menuCatalog";
import { getAuthUser, getToken, request } from "../src/services/api";
import styles from "./BuyNow.module.css";

const PROMO_MAP = {
  FOODIE20: { type: "percent", value: 20 },
  SAVE50: { type: "flat", value: 50 },
};

export default function BuyNowPage() {
  const router = useRouter();
  const [quantity, setQuantity] = useState(1);
  const [locationStatus, setLocationStatus] = useState("");
  const [promoCode, setPromoCode] = useState("");
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [specialInstructions, setSpecialInstructions] = useState("");
  const [message, setMessage] = useState({ text: "", type: "info" });
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);
  const [lastPlacedOrderId, setLastPlacedOrderId] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [authReady, setAuthReady] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [isDetectingLocation, setIsDetectingLocation] = useState(false);
  const [locationDetails, setLocationDetails] = useState(null);
  const [paymentProvider, setPaymentProvider] = useState("phonepe");
  const [deliverySlot, setDeliverySlot] = useState("asap");
  const [tipAmount, setTipAmount] = useState(0);
  const [includeCutlery, setIncludeCutlery] = useState(true);
  const [giftWrap, setGiftWrap] = useState(false);
  const [form, setForm] = useState({
    currentLocation: "",
    address: "",
    city: "",
    pincode: "",
    phone: "",
  });

  const extractIndianPincode = (...values) => {
    const text = values
      .filter(Boolean)
      .map((value) => String(value))
      .join(" ");

    const match = text.match(/\b\d{6}\b/);
    return match ? match[0] : "";
  };

  const selectedItem = useMemo(() => {
    const queryIdValue = Array.isArray(router.query?.id) ? router.query.id[0] : router.query?.id;
    const idQuery = Number(queryIdValue);
    if (Number.isFinite(idQuery) && idQuery > 0) {
      const byId = menuItems.find((item) => item.id === idQuery);
      if (byId) return byId;
    }

    const queryItemValue = Array.isArray(router.query?.item) ? router.query.item[0] : router.query?.item;
    const nameQuery = typeof queryItemValue === "string" ? queryItemValue.toLowerCase() : "";
    if (nameQuery) {
      return menuItems.find((item) => item.name.toLowerCase() === nameQuery) || null;
    }

    return null;
  }, [router.query]);

  useEffect(() => {
    const token = getToken();
    const user = getAuthUser();
    setIsLoggedIn(Boolean(token && user));
    setAuthReady(true);
  }, []);

  const subtotal = (selectedItem?.price || 0) * quantity;
  const promoDiscount = useMemo(() => {
    if (!appliedPromo) return 0;
    if (appliedPromo.type === "percent") {
      return Math.round((subtotal * appliedPromo.value) / 100);
    }
    return appliedPromo.value;
  }, [appliedPromo, subtotal]);

  const deliveryCharges = subtotal >= 399 ? 0 : 39;
  const finalTotal = Math.max(0, subtotal - promoDiscount + deliveryCharges + tipAmount + (giftWrap ? 20 : 0));
  const estimatedMinutes = quantity >= 3 ? 40 : 30;

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setFieldErrors((prev) => ({ ...prev, [key]: "" }));
  };

  const getGeolocationErrorMessage = (error) => {
    if (!error) return "Could not detect location.";

    switch (error.code) {
      case 1:
        return "Location permission denied. Please allow location access in your browser settings.";
      case 2:
        return "Location is currently unavailable. Please check GPS/network and try again.";
      case 3:
        return "Location request timed out. Please try again.";
      default:
        return error.message || "Could not detect location.";
    }
  };

  const handleQuantityChange = (nextValue) => {
    const parsed = Number(nextValue);
    if (!Number.isFinite(parsed) || parsed < 1) {
      setQuantity(1);
      return;
    }
    setQuantity(Math.floor(parsed));
  };

  const detectLocation = async () => {
    // Reset old values so every click performs a fresh lookup.
    setLocationDetails(null);
    setLocationStatus("");

    if (typeof window !== "undefined" && !window.isSecureContext) {
      setLocationStatus("Secure context required for GPS location. Open this app on localhost or HTTPS.");
      return;
    }

    if (typeof navigator === "undefined" || !navigator.geolocation) {
      setLocationStatus("Geolocation is not supported on this device/browser.");
      return;
    }

    if (navigator.permissions?.query) {
      try {
        const permissionStatus = await navigator.permissions.query({ name: "geolocation" });

        if (permissionStatus.state === "denied") {
          setLocationStatus("Location permission is blocked. Enable it in browser/site settings and try again.");
          return;
        }

        if (permissionStatus.state === "prompt") {
          setLocationStatus("Please allow location permission in the browser prompt...");
        }
      } catch {
        // Continue with geolocation request if Permissions API is unavailable.
      }
    }

    setIsDetectingLocation(true);
    setLocationStatus("Detecting your current GPS location...");

    const MAX_ACCEPTABLE_ACCURACY_METERS = 1000;

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const lat = Number(position.coords.latitude).toFixed(5);
        const lng = Number(position.coords.longitude).toFixed(5);
        const accuracy = Math.round(Number(position.coords.accuracy || 0));

        if (accuracy > MAX_ACCEPTABLE_ACCURACY_METERS) {
          setLocationDetails(null);
          setLocationStatus("Could not detect precise location. Please turn on GPS and try again.");
          setIsDetectingLocation(false);
          return;
        }

        updateField("currentLocation", `Lat ${lat}, Lng ${lng}`);

        let locality = "";
        let district = "";
        let state = "";
        let country = "";
        let postcode = "";
        let street = "";
        let refinedPincode = "";

        try {
          const osmResponse = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=jsonv2&addressdetails=1&zoom=18&lat=${lat}&lon=${lng}&_=${Date.now()}`,
            {
              headers: { "Accept-Language": "en" },
              cache: "no-store",
            }
          );
          const osmData = await osmResponse.json();
          const address = osmData?.address || {};
          const displayParts = String(osmData?.display_name || "")
            .split(",")
            .map((part) => part.trim())
            .filter(Boolean);

          locality =
            address.amenity ||
            address.school ||
            address.university ||
            address.college ||
            address.institution ||
            address.campus ||
            address.neighbourhood ||
            address.suburb ||
            address.city_district ||
            address.city ||
            address.town ||
            address.village ||
            address.hamlet ||
            displayParts[0] ||
            "";

          district =
            address.state_district ||
            address.county ||
            address.region ||
            address.city_district ||
            address.municipality ||
            displayParts[1] ||
            "";

          state = address.state || displayParts[2] || "";
          country = address.country || displayParts[displayParts.length - 1] || "";
          postcode = address.postcode || "";
          street = [address.house_number, address.road, address.neighbourhood, address.suburb].filter(Boolean).join(", ");
          refinedPincode = extractIndianPincode(address.postcode, osmData?.display_name);
        } catch {
          // Keep coordinate-only data if reverse-geocoding is unavailable.
        }

        const cleanedPincode = refinedPincode || String(postcode).replace(/\D/g, "").slice(0, 6);
        const resolvedLabel = [locality, district].filter(Boolean).join(", ") || locality || `Lat ${lat}, Lng ${lng}`;

        updateField("currentLocation", `${resolvedLabel} (Lat ${lat}, Lng ${lng})`);
        updateField("city", locality || district || state || "");
        updateField("pincode", cleanedPincode);
        if (street) updateField("address", street);

        setLocationDetails({
          locality: locality || "Unknown locality",
          district: district || "Unknown district",
          state: state || "Unknown state",
          country: country || "Unknown country",
          lat,
          lng,
          accuracy,
        });

        setLocationStatus(`Location detected successfully (accuracy ~${accuracy}m).`);
        setIsDetectingLocation(false);
      },
      (error) => {
        setLocationStatus(getGeolocationErrorMessage(error));
        setIsDetectingLocation(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 20000,
        maximumAge: 0,
      }
    );
  };

  const applyPromo = () => {
    if (appliedPromo) {
      setAppliedPromo(null);
      setPromoCode("");
      setMessage({ text: "Promo code removed.", type: "info" });
      return;
    }

    const code = promoCode.trim().toUpperCase();
    if (!code) {
      setAppliedPromo(null);
      setMessage({ text: "Enter a promo code to apply discount.", type: "warning" });
      return;
    }

    const promo = PROMO_MAP[code];
    if (!promo) {
      setAppliedPromo(null);
      setMessage({ text: "Invalid promo code. Try FOODIE20 or SAVE50.", type: "error" });
      return;
    }

    setAppliedPromo(promo);
    setMessage({ text: `Promo ${code} applied successfully.`, type: "success" });
  };

  const useSavedAddress = () => {
    setForm((prev) => ({
      ...prev,
      address: prev.address || "",
      city: prev.city || "",
      pincode: prev.pincode || "",
      phone: prev.phone || "",
    }));
    setMessage({ text: "No hardcoded address applied. Use Detect Current Location or enter details manually.", type: "info" });
  };

  const clearDeliveryForm = () => {
    setForm({
      currentLocation: "",
      address: "",
      city: "",
      pincode: "",
      phone: "",
    });
    setFieldErrors({});
    setLocationDetails(null);
    setMessage({ text: "Delivery details cleared.", type: "info" });
  };

  const launchPaymentApp = (provider) => {
    const amount = Number(finalTotal || 0).toFixed(2);
    const payee = "foodiehub@upi";
    const note = encodeURIComponent(`FoodieHub order for ${selectedItem?.name || "Food"}`);
    const upiFallback = `upi://pay?pa=${payee}&pn=FoodieHub&am=${amount}&cu=INR&tn=${note}`;

    const intents = {
      phonepe: `phonepe://pay?pa=${payee}&pn=FoodieHub&am=${amount}&cu=INR&tn=${note}`,
      gpay: `tez://upi/pay?pa=${payee}&pn=FoodieHub&am=${amount}&cu=INR&tn=${note}`,
      paytm: `paytmmp://pay?pa=${payee}&pn=FoodieHub&am=${amount}&cu=INR&tn=${note}`,
      card: "https://www.visa.co.in/pay-with-visa/find-a-card.html",
    };

    setPaymentProvider(provider);

    if (typeof window !== "undefined") {
      const target = intents[provider] || intents.card;
      const fallbackTarget = provider === "card" ? intents.card : upiFallback;

      // Attempt provider-specific app intent first, then fallback to generic UPI link.
      const start = Date.now();
      window.location.href = target;
      setTimeout(() => {
        if (Date.now() - start < 1700 && document.visibilityState === "visible") {
          window.location.href = fallbackTarget;
        }
      }, 1200);
    }

    setMessage({ text: `Opening ${provider.toUpperCase()} payment...`, type: "info" });
  };

  const validateDeliveryForm = () => {
    const nextErrors = {};

    if (!form.address.trim()) nextErrors.address = "Address is required";
    if (!form.city.trim()) nextErrors.city = "City is required";
    if (!form.pincode || form.pincode.length < 6) nextErrors.pincode = "Enter valid 6-digit pincode";
    if (!form.phone || form.phone.length < 10) nextErrors.phone = "Enter valid 10-digit phone number";

    setFieldErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const placeOrder = async () => {
    if (!selectedItem) return;

    if (!validateDeliveryForm()) {
      setMessage({ text: "Please correct highlighted fields before placing order.", type: "warning" });
      return;
    }

    try {
      setIsPlacingOrder(true);
      setMessage({ text: "Placing your order securely...", type: "info" });

      const payload = {
        items: [{ food_id: selectedItem.id, quantity }],
      };

      const result = await request("/orders", {
        method: "POST",
        body: JSON.stringify(payload),
      });

      const orderId = result?.order?.id || null;

      setLastPlacedOrderId(orderId);
      setMessage({
        text: `✅ Order placed successfully${orderId ? ` (Order #${orderId})` : ""}. Redirecting to order details...`,
        type: "success",
      });

      setTimeout(() => {
        router.push(`/order-success?orderId=${encodeURIComponent(orderId || "NA")}&item=${encodeURIComponent(selectedItem.name)}&qty=${quantity}&total=${finalTotal}&eta=${estimatedMinutes}&pay=${encodeURIComponent(paymentMethod)}&provider=${encodeURIComponent(paymentProvider)}&promo=${encodeURIComponent(appliedPromo ? promoCode.toUpperCase() : "NONE")}&slot=${encodeURIComponent(deliverySlot)}&tip=${tipAmount}&cutlery=${includeCutlery ? "yes" : "no"}&gift=${giftWrap ? "yes" : "no"}`);
      }, 700);
    } catch (error) {
      setMessage({ text: error.message || "Could not place order. Please try again.", type: "error" });
    } finally {
      setIsPlacingOrder(false);
    }
  };

  if (!authReady) {
    return <main className={styles.page}></main>;
  }

  if (!isLoggedIn) {
    return (
      <main className={styles.page}>
        <section className={styles.notFoundCard}>
          <h1>🔐 Login Required</h1>
          <p>Please login first to access checkout and place your order.</p>
          <div className={styles.authRow}>
            <Link href="/login" className={styles.primaryBtn}>Login</Link>
            <Link href="/register" className={styles.secondaryBtn}>Signup</Link>
          </div>
        </section>
      </main>
    );
  }

  if (!selectedItem) {
    return (                        
      <main className={styles.page}>
        <section className={styles.notFoundCard}>
          <h1>Item not found</h1>
          <p>Please return to menu and choose a valid food item.</p>
          <Link href="/menu" className={styles.primaryBtn}>Go to Menu</Link>
        </section>
      </main>
    );
  }

  return (
    <main className={styles.page}>
      <header className={styles.topBar}>
        <Link href="/menu" className={styles.backBtn}>← Back to Menu</Link>
        <h1 className={styles.title}>Checkout • Buy Now</h1>
        <span className={styles.deliveryEta}>⏱️ Delivery in ~{estimatedMinutes} mins</span>
      </header>

      {message.text ? (
        <div className={`${styles.toast} ${styles[message.type] || ""}`}>
          {message.text}
        </div>
      ) : null}

      {lastPlacedOrderId ? (
        <section className={styles.orderPlacedCard}>
          <h3>Order Confirmed</h3>
          <p>Your order reference is <strong>#{lastPlacedOrderId}</strong>. We have started preparing your food and will deliver it soon.</p>
        </section>
      ) : null}

      <div className={styles.layout}>
        <section className={styles.card}>
          <h2>🧾 1. Selected Food Item Details</h2>
          <div className={styles.itemRow}>
            <img src={selectedItem.image} alt={selectedItem.name} className={styles.foodImage} />
            <div className={styles.itemInfo}>
              <h3>{selectedItem.name}</h3>
              <p>Price: ₹{selectedItem.price}</p>
              <div className={styles.qtyWrap}>
                <span>Quantity</span>
                <div className={styles.qtyControl}>
                  <button type="button" onClick={() => handleQuantityChange(quantity - 1)}>➖</button>
                  <input
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(event) => handleQuantityChange(event.target.value)}
                    className={styles.qtyInput}
                  />
                  <button type="button" onClick={() => handleQuantityChange(quantity + 1)}>➕</button>
                </div>
              </div>
              <p className={styles.totalPrice}>Total Price: ₹{subtotal}</p>
            </div>
          </div>
        </section>

        <section className={styles.card}>
          <h2>📍 2. Delivery Information</h2>
          <div className={styles.fieldGrid}>
            <div className={styles.fieldSpan2}>
              <label>Current Location</label>
              <div className={styles.locationRow}>
                <input value={form.currentLocation} onChange={(e) => updateField("currentLocation", e.target.value)} placeholder="Auto-detect or type manually" />
                <button type="button" onClick={detectLocation} disabled={isDetectingLocation}>
                  📍 Detect
                </button>
              </div>
              {locationStatus ? <small>{locationStatus}</small> : null}
              {locationDetails ? (
                <div className={styles.locationMetaCard}>
                  <span><strong>Area:</strong> {locationDetails.locality}</span>
                  <span><strong>District:</strong> {locationDetails.district}</span>
                  <span><strong>State:</strong> {locationDetails.state}</span>
                  <span><strong>Latitude:</strong> {locationDetails.lat}</span>
                  <span><strong>Longitude:</strong> {locationDetails.lng}</span>
                  <span>
                    <strong>Accuracy:</strong>{" "}
                    {typeof locationDetails.accuracy === "number"
                      ? `~${locationDetails.accuracy}m`
                      : (locationDetails.accuracy || "N/A")}
                  </span>
                </div>
              ) : null}
            </div>

            <div className={styles.fieldSpan2}>
              <div className={styles.inlineActionRow}>
                <button type="button" className={styles.lightActionBtn} onClick={useSavedAddress}>Use Saved Address</button>
                <button type="button" className={styles.lightActionBtn} onClick={clearDeliveryForm}>Clear Form</button>
              </div>
            </div>

            <div className={styles.fieldSpan2}>
              <label>Address</label>
              <input value={form.address} onChange={(e) => updateField("address", e.target.value)} placeholder="House no, street, landmark" />
              {fieldErrors.address ? <small className={styles.errorText}>{fieldErrors.address}</small> : null}
            </div>

            <div>
              <label>City</label>
              <input value={form.city} onChange={(e) => updateField("city", e.target.value)} placeholder="City" />
              {fieldErrors.city ? <small className={styles.errorText}>{fieldErrors.city}</small> : null}
            </div>

            <div>
              <label>Pincode</label>
              <input value={form.pincode} onChange={(e) => updateField("pincode", e.target.value.replace(/\D/g, ""))} placeholder="Pincode" maxLength={6} />
              {fieldErrors.pincode ? <small className={styles.errorText}>{fieldErrors.pincode}</small> : null}
            </div>

            <div className={styles.fieldSpan2}>
              <label>Phone Number</label>
              <input value={form.phone} onChange={(e) => updateField("phone", e.target.value.replace(/\D/g, ""))} placeholder="Phone Number" maxLength={10} />
              {fieldErrors.phone ? <small className={styles.errorText}>{fieldErrors.phone}</small> : null}
            </div>
          </div>
        </section>

        <section className={styles.card}>
          <h2>💳 3. Payment Section</h2>
          <div className={styles.paymentMethods}>
            <label className={`${styles.radioCard} ${paymentMethod === "cod" ? styles.radioCardActive : ""}`}>
              <input type="radio" name="payment" checked={paymentMethod === "cod"} onChange={() => setPaymentMethod("cod")} />
              <span>Cash on Delivery (COD)</span>
            </label>
            <label className={`${styles.radioCard} ${paymentMethod === "upi" ? styles.radioCardActive : ""}`}>
              <input type="radio" name="payment" checked={paymentMethod === "upi"} onChange={() => setPaymentMethod("upi")} />
              <span>UPI / Card Payment</span>
            </label>
          </div>

          {paymentMethod === "upi" ? (
            <div className={styles.paymentProviderGrid}>
              <button
                type="button"
                className={`${styles.paymentProviderBtn} ${paymentProvider === "phonepe" ? styles.paymentProviderBtnActive : ""}`}
                onClick={() => launchPaymentApp("phonepe")}
              >
                🟣 PhonePe
              </button>
              <button
                type="button"
                className={`${styles.paymentProviderBtn} ${paymentProvider === "gpay" ? styles.paymentProviderBtnActive : ""}`}
                onClick={() => launchPaymentApp("gpay")}
              >
                🔵 Google Pay
              </button>
              <button
                type="button"
                className={`${styles.paymentProviderBtn} ${paymentProvider === "paytm" ? styles.paymentProviderBtnActive : ""}`}
                onClick={() => launchPaymentApp("paytm")}
              >
                📱 Paytm
              </button>
              <button
                type="button"
                className={`${styles.paymentProviderBtn} ${paymentProvider === "card" ? styles.paymentProviderBtnActive : ""}`}
                onClick={() => launchPaymentApp("card")}
              >
                💳 Card
              </button>
            </div>
          ) : null}
        </section>

        <section className={styles.card}>
          <h2>📝 4. Order Summary</h2>
          <div className={styles.summaryRow}><span>{selectedItem.name} × {quantity}</span><strong>₹{subtotal}</strong></div>
          <div className={styles.summaryRow}><span>Subtotal</span><strong>₹{subtotal}</strong></div>
          <div className={styles.summaryRow}><span>Delivery Charges</span><strong>{deliveryCharges === 0 ? "FREE" : `₹${deliveryCharges}`}</strong></div>
          <div className={styles.summaryRow}><span>Tip</span><strong>₹{tipAmount}</strong></div>
          <div className={styles.summaryRow}><span>Gift Wrap</span><strong>{giftWrap ? "₹20" : "₹0"}</strong></div>
          <div className={styles.summaryRow}><span>Discount</span><strong>-₹{promoDiscount}</strong></div>
          <div className={`${styles.summaryRow} ${styles.finalRow}`}><span>Final Total Amount</span><strong>₹{finalTotal}</strong></div>
        </section>

        <section className={styles.card}>
          <h2>🧠 6. Smart Checkout Tools</h2>
          <div className={styles.promoRow}>
            <input value={promoCode} onChange={(e) => setPromoCode(e.target.value)} placeholder="Promo code (FOODIE20 / SAVE50)" />
            <button type="button" onClick={applyPromo}>{appliedPromo ? "Remove" : "Apply"}</button>
          </div>
          {appliedPromo ? <p className={styles.promoAppliedText}>Promo applied: {promoCode.toUpperCase()}</p> : null}

          <div className={styles.toolSection}>
            <label>Delivery Slot</label>
            <select value={deliverySlot} onChange={(e) => setDeliverySlot(e.target.value)} className={styles.toolSelect}>
              <option value="asap">As Soon As Possible</option>
              <option value="slot-30">Within 30 Minutes</option>
              <option value="slot-60">Within 60 Minutes</option>
              <option value="evening">Evening Slot (7 PM - 9 PM)</option>
            </select>
          </div>

          <div className={styles.toolSection}>
            <label>Add Delivery Tip</label>
            <div className={styles.tipRow}>
              {[0, 20, 40, 60].map((tip) => (
                <button
                  key={tip}
                  type="button"
                  className={`${styles.tipBtn} ${tipAmount === tip ? styles.tipBtnActive : ""}`}
                  onClick={() => setTipAmount(tip)}
                >
                  {tip === 0 ? "No Tip" : `₹${tip}`}
                </button>
              ))}
            </div>
          </div>

          <div className={styles.toggleRow}>
            <label className={styles.toggleItem}>
              <input type="checkbox" checked={includeCutlery} onChange={(e) => setIncludeCutlery(e.target.checked)} />
              <span>Include cutlery</span>
            </label>
            <label className={styles.toggleItem}>
              <input type="checkbox" checked={giftWrap} onChange={(e) => setGiftWrap(e.target.checked)} />
              <span>Add gift wrap (+₹20)</span>
            </label>
          </div>

          <p className={styles.hintText}>Estimated delivery time: <strong>{estimatedMinutes} mins</strong></p>
          <label>Special Instructions</label>
          <textarea
            className={styles.specialInput}
            rows={3}
            value={specialInstructions}
            onChange={(e) => setSpecialInstructions(e.target.value)}
            placeholder="Example: less spicy, no onion, call before delivery"
          />
        </section>

        <section className={styles.actionsCard}>
          <h2>🎯 5. Action Buttons</h2>
          <div className={styles.actionsRow}>
            <button
              type="button"
              className={`${styles.placeOrderBtn} ${isPlacingOrder ? styles.placeOrderBtnLoading : ""}`}
              onClick={placeOrder}
              disabled={isPlacingOrder}
            >
              {isPlacingOrder ? "⏳ Placing Order..." : "✅ Place Order"}
            </button>
            <button type="button" className={styles.cancelBtn} onClick={() => router.push("/menu")} disabled={isPlacingOrder}>❌ Cancel / Back</button>
          </div>
        </section>
      </div>
    </main>
  );
}
