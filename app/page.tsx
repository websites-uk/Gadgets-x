"use client";
import { useMemo, useState } from "react";
import { ArrowUpRight, ShoppingBag, Smartphone, Watch, Headphones, Tablet, Zap } from "lucide-react";

const products = [
  {name:"iPhone XR · 64GB",price:250000,kind:"phone",tag:"Everyday essential"},
  {name:"iPhone 11 Pro Max · 64GB",price:380000,kind:"phone",tag:"Pro performance"},
  {name:"iPhone 12 Pro Max · 256GB",price:580000,kind:"phone",tag:"Big-screen power"},
  {name:"iPhone 13 Pro Max · 128GB",price:500000,kind:"phone",tag:"A powerful upgrade"},
  {name:"iPhone 14 Pro Max · 256GB",price:900000,kind:"phone",tag:"Premium choice"},
  {name:"iPad Mini · 12th Gen",price:200000,kind:"tablet",tag:"Portable productivity"},
  {name:"Earpods Pro",price:70000,kind:"audio",tag:"Clear everyday audio"},
  {name:"Oraimo Power Bank · 40,000mAh",price:42000,kind:"power",tag:"Power that travels"},
  {name:"Tripod + Ring Light",price:28500,kind:"power",tag:"Create anywhere"},
  {name:"Apple Smart Watch",price:200000,kind:"watch",tag:"Stay connected"},
  {name:"Samsung S22 Ultra",price:700000,kind:"phone",tag:"Android flagship"},
];
const money=(n:number)=>"₦"+n.toLocaleString("en-NG");
function ProductIcon({kind}:{kind:string}){const props={size:70,strokeWidth:1.1};if(kind==="tablet")return <Tablet {...props}/>;if(kind==="audio")return <Headphones {...props}/>;if(kind==="watch")return <Watch {...props}/>;if(kind==="power")return <Zap {...props}/>;return <Smartphone {...props}/>}

export default function Home(){
 const [cart,setCart]=useState<number[]>([]);
 const count=cart.length;
 const total=useMemo(()=>cart.reduce((sum,i)=>sum+products[i].price,0),[cart]);
 return <main><header className="shell nav"><a className="logo" href="#">GADGET <span>X.</span></a><nav className="navlinks"><a href="#shop">Shop</a><a href="#how-it-works">How it works</a><a href="#contact">Contact</a></nav><a className="nav-cta" href="#shop"><ShoppingBag size={15} style={{verticalAlign:"middle",marginRight:7}}/>Basket ({count})</a></header>
 <section className="shell hero"><div><div className="eyebrow">TECHNOLOGY, MADE MORE ACCESSIBLE</div><h1>Your next upgrade.<br/><em>On your terms.</em></h1><p>Get the devices you want with a simple payment plan. Start with 30% upfront, then spread the remaining balance across five months.</p><a className="primary" href="#shop" style={{display:"inline-block",marginTop:14}}>Explore the collection <ArrowUpRight size={16} style={{verticalAlign:"middle"}}/></a><div className="plan"><div><strong>30%</strong>Initial payment</div><div><strong>5 months</strong>To complete balance</div></div></div><div className="hero-art"><div className="phone"/></div></section>
 <section className="shell" id="shop"><div className="section-head"><div><div className="eyebrow">THE GADGET X EDIT</div><h2>Find your next favourite.</h2><div className="muted">Explore devices and everyday essentials.</div></div></div><div className="grid">{products.map((p,i)=><article className="product" key={p.name}><div className="product-visual"><ProductIcon kind={p.kind}/></div><div className="eyebrow">{p.tag}</div><h3>{p.name}</h3><div className="price">{money(p.price)}</div><div className="deposit">30% today: {money(Math.round(p.price*.3))}</div><button className="primary" onClick={()=>setCart(v=>[...v,i])}>Add to cart <ArrowUpRight size={15} style={{verticalAlign:"middle"}}/></button></article>)}</div></section>
 <section className="shell" id="how-it-works" style={{paddingBottom:80}}><div className="eyebrow">SIMPLE BY DESIGN</div><h2 style={{fontFamily:"Space Grotesk",fontSize:34}}>A clearer way to get your tech.</h2><div className="grid" style={{paddingBottom:0}}><article className="product"><div className="eyebrow">01 / CHOOSE</div><h3>Pick your device</h3><p className="muted">Choose from the Gadget X collection and add it to your basket.</p></article><article className="product"><div className="eyebrow">02 / CHECKOUT</div><h3>Share delivery details</h3><p className="muted">Provide your contact and delivery information before proceeding to payment.</p></article><article className="product"><div className="eyebrow">03 / PAY</div><h3>Start with 30%</h3><p className="muted">Pay the initial 30%. The remaining 70% is planned over five months, subject to confirmed terms.</p></article></div>{count>0&&<div className="product" style={{marginTop:20,display:"flex",justifyContent:"space-between",alignItems:"center",gap:20,flexWrap:"wrap"}}><div><div className="eyebrow">YOUR BASKET · {count} ITEM(S)</div><h3>{money(total)} total</h3><div className="deposit">30% initial amount: {money(Math.round(total*.3))}</div></div><button className="primary" onClick={()=>alert("Checkout will be enabled after secure order storage, delivery form and Flutterwave verification are configured.")}>Continue to checkout</button></div>}</section>
 <footer className="shell footer" id="contact"><span>© {new Date().getFullYear()} GADGET X. All rights reserved.</span><span>Premium tech. Flexible payments.</span></footer></main>
}
