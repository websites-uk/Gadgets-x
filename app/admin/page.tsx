"use client";

import { useCallback, useEffect, useState } from "react";
import { LockKeyhole, LogOut, RefreshCw, Package, ClipboardList, Clock3, CheckCircle2 } from "lucide-react";

type Order = {
  id: string; orderRef: string; customerName: string; email: string; phone: string;
  address: string; city: string; state: string; notes: string | null;
  items: {name:string;quantity:number;unitPrice:number}[];
  totalAmount: number; depositAmount: number; balanceAmount: number;
  orderStatus: string; paymentStatus: string; createdAt: string;
};
const money=(n:number)=>"₦"+n.toLocaleString("en-NG");
const statuses=["pending","confirmed","processing","delivered","cancelled"];

export default function AdminPage(){
  const [authenticated,setAuthenticated]=useState(false);
  const [password,setPassword]=useState("");
  const [orders,setOrders]=useState<Order[]>([]);
  const [loading,setLoading]=useState(false);
  const [error,setError]=useState("");
  const [busy,setBusy]=useState("");
  const [expanded,setExpanded]=useState<string|null>(null);

  const loadOrders=useCallback(async()=>{
    setLoading(true);setError("");
    try{
      const response=await fetch("/api/admin/orders",{cache:"no-store"});
      const data=await response.json();
      if(response.status===401){setAuthenticated(false);return;}
      if(!response.ok)throw new Error(data.error||"Could not load orders.");
      setOrders(data.orders);setAuthenticated(true);
    }catch(e){setError(e instanceof Error?e.message:"Unable to load orders.");}
    finally{setLoading(false);}
  },[]);

  useEffect(()=>{void loadOrders();},[loadOrders]);

  async function login(event:React.FormEvent<HTMLFormElement>){
    event.preventDefault();setError("");setBusy("login");
    try{
      const response=await fetch("/api/admin/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({password})});
      const data=await response.json();
      if(!response.ok)throw new Error(data.error||"Login failed.");
      setPassword("");await loadOrders();
    }catch(e){setError(e instanceof Error?e.message:"Login failed.");}
    finally{setBusy("");}
  }

  async function updateStatus(id:string,orderStatus:string){
    setBusy(id);setError("");
    try{
      const response=await fetch("/api/admin/orders/"+id,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({orderStatus})});
      const data=await response.json();
      if(!response.ok)throw new Error(data.error||"Could not update order.");
      setOrders(current=>current.map(order=>order.id===id?{...order,orderStatus}:order));
    }catch(e){setError(e instanceof Error?e.message:"Update failed.");}
    finally{setBusy("");}
  }

  async function logout(){
    await fetch("/api/admin/logout",{method:"POST"});
    setAuthenticated(false);setOrders([]);
  }

  if(!authenticated)return <main className="admin-shell"><section className="admin-login"><a className="brand" href="/">GADGET<span>X</span></a><div className="admin-lock"><LockKeyhole size={22}/></div><div className="eyebrow">GADGET X / PRIVATE AREA</div><h1>Admin sign in</h1><p>Sign in to view and manage customer order requests.</p><form onSubmit={login}><label>Admin password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} required autoComplete="current-password"/></label>{error&&<p className="admin-error">{error}</p>}<button className="button button-dark" disabled={busy==="login"}>{busy==="login"?"Signing in…":"Sign in"}</button></form><a className="admin-back" href="/">← Back to store</a></section></main>;

  const pending=orders.filter(o=>o.orderStatus==="pending").length;
  const active=orders.filter(o=>["confirmed","processing"].includes(o.orderStatus)).length;
  const delivered=orders.filter(o=>o.orderStatus==="delivered").length;

  return <main className="admin-dashboard"><header className="admin-topbar"><a className="brand" href="/">GADGET<span>X</span></a><div><span>STORE ADMIN</span><button onClick={loadOrders} aria-label="Refresh orders"><RefreshCw size={16}/></button><button onClick={logout}><LogOut size={16}/> Sign out</button></div></header><div className="admin-content"><div className="admin-heading"><div><div className="eyebrow">OPERATIONS / OVERVIEW</div><h1>Order dashboard</h1><p>Review incoming orders, customer details and fulfilment status.</p></div><button className="admin-refresh" onClick={loadOrders}><RefreshCw size={15}/> Refresh</button></div>{error&&<p className="admin-error">{error}</p>}<div className="admin-stats"><article><ClipboardList/><span>TOTAL ORDERS</span><strong>{orders.length}</strong></article><article><Clock3/><span>AWAITING REVIEW</span><strong>{pending}</strong></article><article><Package/><span>IN PROGRESS</span><strong>{active}</strong></article><article><CheckCircle2/><span>DELIVERED</span><strong>{delivered}</strong></article></div><section className="admin-orders"><div className="admin-orders-title"><div><h2>Customer orders</h2><p>Latest 200 order requests</p></div><span>{loading?"Refreshing…":orders.length+" RECORDS"}</span></div>{orders.length===0&&!loading?<div className="admin-empty">No orders yet. New checkout submissions will appear here.</div>:<div className="admin-order-list">{orders.map(order=><article className="admin-order" key={order.id}><button className="admin-order-main" onClick={()=>setExpanded(expanded===order.id?null:order.id)}><span className="order-ref">{order.orderRef}<small>{new Date(order.createdAt).toLocaleString()}</small></span><span className="order-customer">{order.customerName}<small>{order.email}</small></span><strong>{money(order.totalAmount)}</strong><span className={"status-pill status-"+order.orderStatus}>{order.orderStatus}</span><span className="order-chevron">{expanded===order.id?"−":"+"}</span></button>{expanded===order.id&&<div className="admin-order-detail"><div className="order-detail-grid"><div><small>CUSTOMER</small><strong>{order.customerName}</strong><span>{order.phone}</span><span>{order.email}</span></div><div><small>DELIVERY ADDRESS</small><strong>{order.address}</strong><span>{order.city}, {order.state}</span></div><div><small>PAYMENT SUMMARY</small><strong>{money(order.depositAmount)} initial amount</strong><span>{money(order.balanceAmount)} remaining balance</span><span>Payment: {order.paymentStatus.replaceAll("_"," ")}</span></div></div><div className="order-products"><small>ITEMS</small>{order.items.map((item,i)=><span key={i}>{item.quantity} × {item.name} — {money(item.unitPrice*item.quantity)}</span>)}</div>{order.notes&&<p className="order-notes"><b>Customer note:</b> {order.notes}</p>}<label className="status-control">Order status<select value={order.orderStatus} disabled={busy===order.id} onChange={e=>updateStatus(order.id,e.target.value)}>{statuses.map(status=><option key={status} value={status}>{status}</option>)}</select></label></div>}</article>)}</div>}</section><p className="admin-footnote">Customer information is private. Only use it to process and support the order. Payment status is not changed manually in this dashboard.</p></div></main>;
}
