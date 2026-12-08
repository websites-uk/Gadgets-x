"use client";

import { useMemo, useState } from "react";
import { ArrowRight, Check, ChevronDown, Mail, Menu, MessageCircle, Minus, Plus, ShoppingCart, Smartphone, Tablet, Watch, X } from "lucide-react";

type Product = { name: string; price: number; category: string; note: string; image: string; imageAlt: string };
const products: Product[] = [
  { name: "iPhone XR · 64GB", price: 250000, category: "Apple · iPhone", note: "A practical everyday iPhone", image: "https://www.apple.com/newsroom/images/product/iphone/standard/iPhone_XR_white-back_09122018_carousel.jpg.large.jpg", imageAlt: "Official Apple iPhone XR white-finish front and rear studio image" },
  { name: "iPhone 11 Pro Max · 64GB", price: 380000, category: "Apple · iPhone", note: "Large display and capable cameras", image: "https://www.apple.com/newsroom/images/product/iphone/standard/Apple_iPhone-11-Pro_Colors_091019_big.jpg.large.jpg", imageAlt: "Official Apple iPhone 11 Pro lineup studio image on white background" },
  { name: "iPhone 12 Pro Max · 256GB", price: 580000, category: "Apple · iPhone", note: "A spacious Pro model", image: "https://images-na.ssl-images-amazon.com/images/I/71MHTD3uL4L.jpg", imageAlt: "Smartphone shown from the rear" },
  { name: "iPhone 13 Pro Max · 128GB", price: 500000, category: "Apple · iPhone", note: "A balanced everyday upgrade", image: "https://cdn.beebom.com/mobile/2024/01/iPhone-13-Pro-Max.png", imageAlt: "iPhone 13 Pro Max front and rear studio product image on a white background" },
  { name: "iPhone 14 Pro Max · 256GB", price: 900000, category: "Apple · iPhone", note: "Premium large-screen option", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFXonm4RiUwuA8b4kdIGwONfVMSUsWtccaaVX5QYrdSIGTSHRVCIIkP6XO&s=10", imageAlt: "iPhone 14 Pro Max Space Black product image" },
  { name: "iPad Mini", price: 200000, category: "Apple · Tablet", note: "Compact screen for work and play", image: "https://content.abt.com/image.php/a0e4fc885deb616f972d8412b698ca5d?image=%2Fmedia%2Fblog%2Fipad-2.webp", imageAlt: "iPad mini front and rear studio product image on a clean white background" },
  { name: "Apple Smart Watch", price: 200000, category: "Wearables", note: "Useful features on your wrist", image: "https://i5.walmartimages.com/seo/Restored-Apple-Watch-Series-4-GPS-LTE-w-44MM-Silver-Aluminum-Case-White-Sport-Band-Refurbished_e3162746-b965-4bc3-9e6d-d40c26a8264c.61d7c6be287a37a154aa2453f2e6d8d7.jpeg?odnBg=FFFFFF&odnHeight=576&odnWidth=576", imageAlt: "Smart watch product photograph" },
  { name: "Samsung Galaxy S21 Ultra · 256GB", price: 400000, category: "Samsung · Galaxy", note: "Premium camera and large display", image: "https://api.samsungmobilepress.com/file/2D599D0A62B56BE2C6B2621F3AD161F2C7D12091ED11A7156168140A2E3DC1CE85903D23F0EC9C08CBC4CE8FE9103ACC68D169342C49A6124906D0985FBA03C0C5B81C168ABC0CBB0891EB98D897143EC7837E8A8488BD382A3EC7EDCB51D1863069F7A828D915765DFEDE3EDF17627E5A0D9929BB74CC4D8A86924EACC2F5CA62C84C5A93C4B829F0C00E80E2FD79C1C0336FA951B5D8882B33D7F9202B7C33", imageAlt: "Samsung Galaxy S21 Ultra Phantom Black product photograph on a white background" },
  { name: "Samsung S22 Ultra", price: 700000, category: "Samsung · Galaxy", note: "A large-screen Android flagship", image: "https://api.samsungmobilepress.com/file/A20AFBC5AD503566965D392E91618742CB5DA27E14BFBBBADB87121B0A7ADA2078CC174B3F38A9FF96D50E1755011F979945C4E8CC725F605687D548951D40042242598D49AD0FD2FE86B85085CC6B6B90A646A444171535D60D76DF97C05E7A48C83E1E1A8078C5409B9376961B65778895555E5F9B8419B4A818F4E3E68C78B656E8256E34DA4C010E876A0E95755657DB1692B07772FA731AD9A0A333FB1F", imageAlt: "Official Samsung Galaxy S22 Ultra front and rear studio product image on a white background" },
];
const money = (n: number) => "₦" + n.toLocaleString("en-NG");
const deposit = (price: number) => Math.round(price * 0.3);
const remaining = (price: number) => price - deposit(price);

function CategoryIcon({ category }: { category: string }) {
  if (category.includes("Tablet")) return <Tablet size={15} />;
  if (category.includes("Wearables")) return <Watch size={15} />;
  return <Smartphone size={15} />;
}

export default function Home() {
  const [cart, setCart] = useState<number[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [submittingOrder, setSubmittingOrder] = useState(false);
  const [orderError, setOrderError] = useState("");
  const [reviewOrderData, setReviewOrderData] = useState<any>(null);
  const [orderSuccess, setOrderSuccess] = useState<{orderRef:string;totalAmount:number;depositAmount:number;balanceAmount:number}|null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [filter, setFilter] = useState("All products");
  const total = useMemo(() => cart.reduce((sum, index) => sum + products[index].price, 0), [cart]);
  const cartItems = useMemo(() => [...new Set(cart)].map(index => ({ index, quantity: cart.filter(item => item === index).length })), [cart]);
  const visibleProducts = filter === "All products" ? products : products.filter(product => product.category.includes(filter));
  const add = (index: number) => setCart(items => [...items, index]);
  const removeOne = (index: number) => setCart(items => { const copy = [...items]; const at = copy.indexOf(index); if (at !== -1) copy.splice(at, 1); return copy; });

  return (
    <main>
      <div className="announcement">GADGET X EASY BUY · Get your device with 30% upfront</div>
      <header className="site-header">
        <a className="brand" href="#" aria-label="Gadget X home">GADGET<span>X</span></a>
        <nav className={mobileOpen ? "main-nav open" : "main-nav"}>
          <a href="#shop" onClick={() => setMobileOpen(false)}>Shop</a>
          <a href="#easy-buy" onClick={() => setMobileOpen(false)}>Easy Buy</a>
          <a href="#about" onClick={() => setMobileOpen(false)}>About us</a>
          <a href="#contact" onClick={() => setMobileOpen(false)}>Contact</a>
        </nav>
        <div className="header-actions">
          <button className="cart-trigger" onClick={() => setCartOpen(true)}><ShoppingCart size={17}/> Cart <span>{cart.length}</span></button>
          <button className="mobile-menu" aria-label="Toggle menu" onClick={() => setMobileOpen(v => !v)}>{mobileOpen ? <X/> : <Menu/>}</button>
        </div>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow">GADGETS FOR EVERYDAY LIFE</div>
          <h1>Your next device.<br/><span>An easier way to own it.</span></h1>
          <p>Shop phones, tablets and everyday tech essentials. With Gadget X Easy Buy, you can start with 30% of the listed price and spread the remaining balance over five months.</p>
          <div className="hero-actions"><a className="button button-dark" href="#shop">Shop the collection <ArrowRight size={16}/></a><a className="text-link" href="#easy-buy">How Easy Buy works</a></div>
          <div className="hero-proof"><span><Check size={14}/> Clear prices</span><span><Check size={14}/> Secure payment via Flutterwave</span><span><Check size={14}/> Delivery details collected at checkout</span></div>
        </div>
        <div className="hero-photo">
          <div className="hero-photo-main"><img src="https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=1400&q=90" alt="Smartphone displayed on a clean neutral background"/></div>
          <div className="hero-caption"><span>GADGET X / 001</span><strong>Find the right upgrade.</strong></div>
        </div>
      </section>

      <section className="trust-strip">
        <div><strong>30%</strong><span>Initial payment</span></div><div><strong>5 months</strong><span>Balance period</span></div><div><strong>Flutterwave</strong><span>Payment gateway</span></div><div><strong>Gadget X</strong><span>Easy Buy plan</span></div>
      </section>

      <section className="shop-section section-wrap" id="shop">
        <div className="section-top"><div><div className="eyebrow">THE COLLECTION</div><h2>Shop gadgets</h2><p>Choose your device. Every product shows its full price and 30% starting payment.</p></div><div className="catalog-count">01 — {String(products.length).padStart(2,"0")} PRODUCTS</div></div>
        <div className="filters">{["All products","Apple","Samsung","Wearables"].map(item => <button key={item} className={filter === item ? "filter active" : "filter"} onClick={() => setFilter(item)}>{item}</button>)}</div>
        <div className="product-grid">{visibleProducts.map(product => { const index = products.indexOf(product); return <article className="product-card" key={product.name}>
          <div className="product-image"><img src={product.image} alt={product.imageAlt} loading="lazy"/><span className="image-label">{product.category}</span></div>
          <div className="product-details"><div className="product-meta"><span>{product.category}</span><CategoryIcon category={product.category}/></div><h3>{product.name}</h3><p>{product.note}</p>
            <div className="price-line"><strong>{money(product.price)}</strong><span>Full price</span></div>
            <div className="deposit-line"><div><small>PAY 30% UPFRONT</small><strong>{money(deposit(product.price))}</strong></div><div><small>70% BALANCE</small><strong>{money(remaining(product.price))}</strong></div></div>
            <button className="add-button" onClick={() => add(index)}>Add to cart <Plus size={16}/></button>
          </div>
        </article>; })}</div>
              <p className="catalog-count" style={{ marginTop: 24, lineHeight: 1.7 }}>Product imagery is for device identification. Apple and Samsung names, logos and product imagery belong to their respective owners. Actual device colour and appearance may vary by available stock.</p>
      </section>

      <section className="easybuy-section" id="easy-buy"><div className="section-wrap easybuy-inner"><div className="eyebrow">EASY BUY / PAY IN PARTS</div><div className="easybuy-grid"><div><h2>Get it now.<br/><span>Pay over time.</span></h2><p>Easy Buy is Gadget X's flexible payment option for customers who prefer not to pay the full product price at once.</p></div><div className="steps"><div><b>01</b><div><strong>Choose your gadget</strong><p>Select a product and check its full price and 30% starting amount.</p></div></div><div><b>02</b><div><strong>Submit your details</strong><p>Provide accurate contact and delivery information before payment.</p></div></div><div><b>03</b><div><strong>Pay the 30% deposit</strong><p>Complete the initial payment through the secure Flutterwave checkout when enabled.</p></div></div><div><b>04</b><div><strong>Complete the balance</strong><p>The remaining 70% is scheduled over five months according to the agreed payment plan.</p></div></div></div></div><p className="plan-note">Illustrative plan: 30% upfront + 70% balance over five months. Your exact due dates and any applicable fees must be shown and accepted before payment.</p></div></section>

      <section className="about-section section-wrap" id="about"><div className="about-image"><img src="https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=1200&q=85" alt="Carefully arranged consumer technology products" loading="lazy"/></div><div className="about-copy"><div className="eyebrow">WHO WE ARE</div><h2>About Gadget X</h2><p><strong>Gadget X</strong> is your trusted online store for easy gadget purchasing. We understand that not everyone can pay the full price at once — that’s why we introduced <strong>Easy Buy</strong>, a flexible payment plan where you pay just <strong>30% upfront</strong> and spread the remaining cost over <strong>5 months</strong>.</p><p>Every purchase is designed to be clear and straightforward. Payments are intended to be handled through <strong>Flutterwave</strong>, and customers provide their contact and delivery details before payment so orders can be properly processed.</p><p>Shop smart, buy confidently, and enjoy the gadgets you need without having to pay the full amount at once.</p><a className="text-link" href="#contact">Talk to Gadget X <ArrowRight size={15}/></a></div></section>

      <section className="details-section"><div className="section-wrap details-grid"><div><div className="eyebrow">BEFORE YOU ORDER</div><h2>Clear information.<br/>Better buying decisions.</h2><p>Take a moment to review how the Easy Buy plan works and the conditions that apply to an order.</p></div><div className="faq-list">
        <details open><summary>How much do I pay first?<ChevronDown size={17}/></summary><p>You pay 30% of the displayed product price as the initial payment. The remaining 70% is scheduled across five months. The checkout must show the exact amount and schedule before you confirm.</p></details>
        <details><summary>When do I provide delivery details?<ChevronDown size={17}/></summary><p>Your name, phone number, email and delivery address should be submitted before payment, so the order can be associated with the correct customer and delivery destination.</p></details>
        <details><summary>How are payments handled?<ChevronDown size={17}/></summary><p>Gadget X intends to process payments through Flutterwave. An order is only treated as paid after the transaction is verified by the server. Do not send payment to personal accounts.</p></details>
        <details><summary>Can I change or cancel an order?<ChevronDown size={17}/></summary><p>Please contact Gadget X promptly if you notice an error. Cancellation, refunds and remedies for faulty, misdescribed or undelivered goods are subject to applicable consumer-protection law and the final order terms.</p></details>
      </div></div></section>

      <section className="terms-section section-wrap" id="terms"><div className="eyebrow">PLEASE READ BEFORE PAYMENT</div><h2>Terms &amp; conditions</h2><p className="terms-intro">These are draft customer terms for the Gadget X Easy Buy plan. The final version should be reviewed for compliance with applicable Nigerian consumer-protection and payment rules before accepting real orders.</p><div className="terms-grid">
        <article><b>01 / Payment plan</b><p>The customer pays 30% of the listed product price upfront. The remaining 70% is payable over five months on the dates stated in the individual payment agreement. Any fees, delivery charges and due dates must be disclosed before the customer pays.</p></article>
        <article><b>02 / Order confirmation</b><p>An order is not confirmed merely because a customer submits a form. Gadget X must verify the payment with the payment provider and send an order confirmation with the product, amount received and outstanding balance.</p></article>
        <article><b>03 / Refunds and returns</b><p>Change-of-mind refunds may not be available once an order has been processed or delivered. This does not remove any rights or remedies a customer has under applicable law, including where goods are faulty, misdescribed or not delivered.</p></article>
        <article><b>04 / Missed instalments</b><p>If an instalment is missed, Gadget X will contact the customer and follow the agreed payment terms and applicable law. Any late fees or recovery steps must be disclosed in advance and must be lawful.</p></article>
        <article><b>05 / Device restrictions</b><p>A device will not be remotely locked or restricted solely on the basis of this website notice. Any device-management or restriction arrangement would require a separate, clear agreement, informed consent, appropriate technical safeguards and legal review before purchase.</p></article>
        <article><b>06 / Customer information</b><p>Delivery and contact details are collected to process orders, arrange delivery and provide customer support. They must be handled securely and must not be displayed publicly or shared unnecessarily.</p></article>
      </div><p className="terms-footnote">By proceeding with an order, customers should be given the complete terms and a clear payment schedule to review and accept before making payment.</p></section>

      <section className="contact-section" id="contact"><div className="section-wrap contact-inner"><div><div className="eyebrow">NEED A HAND?</div><h2>Let's get you connected.</h2><p>Questions about a product, an order or the Easy Buy plan? Contact Gadget X.</p></div><div className="contact-links"><a href="mailto:gadgetxeasybuy@gmail.com"><Mail size={18}/><span><small>EMAIL</small><strong>gadgetxeasybuy@gmail.com</strong></span><ArrowRight size={16}/></a><a href="https://wa.me/2347043204941" target="_blank" rel="noreferrer"><MessageCircle size={18}/><span><small>WHATSAPP</small><strong>+234 704 320 4941</strong></span><ArrowRight size={16}/></a></div></div></section>

      <footer className="footer"><div className="section-wrap footer-inner"><a className="brand" href="#">GADGET<span>X</span></a><span>© {new Date().getFullYear()} Gadget X. All rights reserved.</span><div><a href="#terms">Terms &amp; conditions</a><a href="#contact">Contact</a></div></div></footer>

      {cartOpen && <div className="cart-backdrop" onClick={() => setCartOpen(false)}><aside className="cart-panel" onClick={event => event.stopPropagation()}><div className="cart-heading"><div><small>YOUR ORDER</small><h2>Shopping cart ({cart.length})</h2></div><button aria-label="Close cart" onClick={() => setCartOpen(false)}><X/></button></div>
        {orderSuccess ? <div className="checkout-success"><div className="success-mark"><Check size={26}/></div><div className="eyebrow">ORDER RECEIVED</div><h2>Thank you.</h2><p>Your order request has been saved. Keep this reference for follow-up.</p><div className="success-reference"><small>ORDER REFERENCE</small><strong>{orderSuccess.orderRef}</strong></div><div className="success-totals"><span>Full price</span><strong>{money(orderSuccess.totalAmount)}</strong><span>30% initial amount</span><strong>{money(orderSuccess.depositAmount)}</strong><span>Remaining balance</span><strong>{money(orderSuccess.balanceAmount)}</strong></div><p className="checkout-notice">No payment has been taken. Gadget X will contact you to confirm stock, delivery and the payment schedule.</p><button className="button button-dark" onClick={() => { setOrderSuccess(null); setCartOpen(false); setCheckoutOpen(false); }}>Continue shopping</button></div> : checkoutOpen ? <><form className="checkout-form" onSubmit={(event) => { event.preventDefault(); setOrderError(""); const form = new FormData(event.currentTarget); const payload = { customerName: String(form.get("customerName")||""), email: String(form.get("email")||""), phone: String(form.get("phone")||""), address: String(form.get("address")||""), city: String(form.get("city")||""), state: String(form.get("state")||""), items: cartItems.map(({index,quantity}) => ({name: products[index].name, quantity})) }; setReviewOrderData(payload); }}><button type="button" className="back-to-cart" onClick={() => setCheckoutOpen(false)}>← Back to cart</button><div className="eyebrow">DELIVERY DETAILS</div><h2>Checkout</h2><p className="checkout-intro">Enter your contact and delivery information. You will review everything before submitting.</p><div className="checkout-fields"><label>Full name<input name="customerName" autoComplete="name" required maxLength={100}/></label><label>Email address<input name="email" type="email" autoComplete="email" required maxLength={160}/></label><label>Phone number<input name="phone" type="tel" autoComplete="tel" required maxLength={30}/></label><label>Delivery address<input name="address" autoComplete="street-address" required maxLength={300}/></label><div className="checkout-two"><label>City<input name="city" autoComplete="address-level2" required maxLength={100}/></label><label>State<input name="state" autoComplete="address-level1" required maxLength={100}/></label></div></div><div className="checkout-total"><span>Order total</span><strong>{money(total)}</strong><span>Initial amount (30%)</span><strong>{money(deposit(total))}</strong><span>Remaining balance (70%)</span><strong>{money(remaining(total))}</strong></div><p className="checkout-notice">Submitting this form does not charge you or confirm product availability. Payment is not enabled yet.</p>{orderError && <p className="checkout-error" role="alert">{orderError}</p>}<button className="button button-dark checkout-submit" disabled={submittingOrder}>{submittingOrder ? "Submitting…" : "Submit order request"}</button><small className="checkout-privacy">Your details are used to process this order and arrange customer support.</small></form>{reviewOrderData && <div className="checkout-review-overlay"><section className="checkout-review" role="dialog" aria-modal="true" aria-labelledby="review-title"><div className="eyebrow">FINAL CHECK</div><h2 id="review-title">Review your details</h2><p>Please make sure everything is correct before you submit your order.</p><div className="review-block"><small>CUSTOMER</small><strong>{reviewOrderData.customerName}</strong><span>{reviewOrderData.email}</span><span>{reviewOrderData.phone}</span></div><div className="review-block"><small>DELIVERY ADDRESS</small><strong>{reviewOrderData.address}</strong><span>{reviewOrderData.city}, {reviewOrderData.state}</span></div><div className="review-block"><small>ORDER</small>{reviewOrderData.items.map((item:any)=><span key={item.name}>{item.quantity} × {item.name}</span>)}</div><div className="checkout-total"><span>Order total</span><strong>{money(total)}</strong><span>Initial amount (30%)</span><strong>{money(deposit(total))}</strong><span>Remaining balance (70%)</span><strong>{money(remaining(total))}</strong></div><p className="checkout-notice">Submitting saves an order request only. No payment is taken at this stage.</p>{orderError&&<p className="checkout-error" role="alert">{orderError}</p>}<div className="review-actions"><button type="button" className="button button-light" onClick={()=>setReviewOrderData(null)}>Edit details</button><button type="button" className="button button-dark" disabled={submittingOrder} onClick={async()=>{setSubmittingOrder(true);setOrderError("");try{const response=await fetch("/api/orders",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(reviewOrderData)});const data=await response.json();if(!response.ok)throw new Error(data.error||"Unable to submit your order.");setOrderSuccess(data.order);setCart([]);setReviewOrderData(null);}catch(error){setOrderError(error instanceof Error?error.message:"Please try again.");}finally{setSubmittingOrder(false);}}}>{submittingOrder?"Submitting…":"Confirm & submit order"}</button></div></section></div>}</> : cart.length === 0 ? <div className="empty-cart"><ShoppingCart size={30}/><p>Your cart is empty.</p><a href="#shop" onClick={() => setCartOpen(false)}>Explore products <ArrowRight size={15}/></a></div> : <><div className="cart-items">{cartItems.map(({index,quantity}) => <div className="cart-item" key={index}><img src={products[index].image} alt=""/><div className="cart-item-info"><strong>{products[index].name}</strong><span>{money(products[index].price)}</span><div className="quantity"><button onClick={() => removeOne(index)} aria-label="Remove one"><Minus size={13}/></button><span>{quantity}</span><button onClick={() => add(index)} aria-label="Add one"><Plus size={13}/></button></div></div><button className="remove-item" onClick={() => setCart(items => items.filter(item => item !== index))}>Remove</button></div>)}</div><div className="cart-summary"><div><span>Full price</span><strong>{money(total)}</strong></div><div><span>30% initial payment</span><strong className="due-now">{money(deposit(total))}</strong></div><div><span>Remaining 70%</span><strong>{money(remaining(total))}</strong></div><p>Remaining balance planned over five months, subject to the final agreed schedule.</p><button className="button button-dark checkout-disabled" onClick={() => { setCheckoutOpen(true); setOrderError(""); }}>Continue to checkout <ArrowRight size={15}/></button><small>Submit your order details first. No payment is collected at this stage.</small></div></>}
      </aside></div>}
    </main>
  );
}
