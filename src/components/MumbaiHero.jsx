import React from 'react';
import { ChefHat, MapPin, ArrowRight, Check, UtensilsCrossed } from 'lucide-react';

const meals = [['dosa','Masala dosa',90],['biryani','Veg biryani',160],['paneer','Paneer masala',180]];

export default function MumbaiHero() {
  return <>
    <header className="market-nav">
      <a className="market-brand" href="/"><UtensilsCrossed size={22}/> DineStack</a>
      <nav aria-label="Main navigation">{[['Features','#features'],['Industries','#outlets'],['Pricing','/pricing'],['About','#about'],['Contact','#contact']].map(([label,url]) => <a key={label} href={url}>{label}</a>)}</nav>
      <a className="market-demo" href="#contact">Book a demo <ArrowRight size={15}/></a>
    </header>
    <section className="market-hero"><div className="market-grid"><div>
      <span className="market-city"><MapPin size={14}/> Mumbai</span>
      <h1>POS software in Mumbai <em>for busy restaurants.</em></h1>
      <p>Explore our startup’s restaurant POS demo. Place a sample table order, check its kitchen ticket, and preview the bill.</p>
      <div className="market-actions"><a href="#contact">Book a free demo <ArrowRight size={16}/></a><a href="/portal">Explore the POS</a></div>
      <div className="market-points">{['Table QR ordering','Kitchen display','GST billing'].map(label=><span key={label}><Check size={14}/>{label}</span>)}</div>
    </div><figure><div className="market-screen">
      <div className="market-bar"><strong>DineStack</strong><span>Restaurant counter</span></div>
      <div className="market-order"><small>ORDER #1042</small><h2>Table 04</h2>
      {meals.map(([img,name,price])=><div className="market-item" key={img}><img src={'/assets/'+img+'.jpg'} alt=""/><b>{name}</b><span>₹{price}</span></div>)}
      <div className="market-total"><strong>Subtotal</strong><strong>₹430</strong></div>
      </div></div><figcaption><ChefHat size={15}/> Sample order · Demo counter</figcaption></figure>
    </div></section>
  </>;
}
