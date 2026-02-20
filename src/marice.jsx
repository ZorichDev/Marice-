import React, { useState, useEffect } from "react";

const O = "#F07C1F", T = "#1A5C5A", Y = "#F5C518", OW = "#FDF8F3", DK = "#111111", GR = "#666666";

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,300&display=swap');
  *{margin:0;padding:0;box-sizing:border-box;}
  body{font-family:'DM Sans',sans-serif;background:${OW};color:${DK};overflow-x:hidden;}

  .nav{position:fixed;top:0;left:0;right:0;z-index:200;display:flex;align-items:center;justify-content:space-between;padding:16px 60px;background:rgba(253,248,243,0.95);backdrop-filter:blur(16px);border-bottom:1.5px solid rgba(240,124,31,0.1);transition:box-shadow 0.3s;}
  .nav.scrolled{box-shadow:0 4px 40px rgba(240,124,31,0.08);}
  .logo{display:flex;align-items:center;gap:10px;cursor:pointer;}
  .logo-text{font-family:'Syne',sans-serif;font-size:1.5rem;font-weight:800;color:${O};}
  .logo-sub{font-size:0.62rem;color:${GR};letter-spacing:0.1em;text-transform:uppercase;}
  .nav-links{display:flex;gap:32px;list-style:none;}
  .nav-links a{font-family:'Syne',sans-serif;font-weight:600;font-size:0.82rem;letter-spacing:0.07em;text-transform:uppercase;color:${DK};text-decoration:none;cursor:pointer;position:relative;padding-bottom:3px;transition:color 0.2s;}
  .nav-links a::after{content:'';position:absolute;left:0;bottom:0;width:0;height:2px;background:${O};transition:width 0.3s;}
  .nav-links a:hover::after,.nav-links a.active::after{width:100%;}
  .nav-links a:hover,.nav-links a.active{color:${O};}
  .nav-cta{background:${O};color:#fff;font-family:'Syne',sans-serif;font-weight:700;font-size:0.8rem;letter-spacing:0.07em;text-transform:uppercase;padding:11px 26px;border:none;cursor:pointer;border-radius:6px;transition:background 0.2s,transform 0.15s;}
  .nav-cta:hover{background:#d96b10;transform:translateY(-1px);}

  .hero{min-height:100vh;display:grid;grid-template-columns:1.1fr 0.9fr;align-items:center;padding:130px 60px 80px;gap:60px;position:relative;overflow:hidden;}
  .hero::before{content:'';position:absolute;right:-60px;top:-60px;width:500px;height:500px;border-radius:50%;background:radial-gradient(circle,rgba(240,124,31,0.07) 0%,transparent 70%);pointer-events:none;}
  .badge{display:inline-flex;align-items:center;gap:8px;background:rgba(240,124,31,0.1);border:1px solid rgba(240,124,31,0.25);padding:6px 16px;border-radius:100px;margin-bottom:24px;}
  .badge-dot{width:7px;height:7px;background:${O};border-radius:50%;animation:pulse 2s infinite;}
  @keyframes pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:0.5;transform:scale(1.4)}}
  .badge-text{font-size:0.76rem;font-weight:500;color:${O};letter-spacing:0.05em;}
  .h1{font-family:'Syne',sans-serif;font-weight:800;font-size:clamp(2.8rem,5vw,5rem);line-height:1.04;margin-bottom:22px;}
  .acc-o{color:${O};}
  .acc-t{color:#fff;background:${T};padding:0 12px;display:inline-block;transform:skewX(-3deg);}
  .hero-p{font-size:1.05rem;color:${GR};line-height:1.8;max-width:460px;margin-bottom:36px;font-weight:300;}
  .store-row{display:flex;gap:12px;margin-bottom:36px;flex-wrap:wrap;}
  .sbtn{display:flex;align-items:center;gap:10px;padding:12px 22px;border-radius:8px;cursor:pointer;border:none;color:#fff;text-decoration:none;transition:all 0.2s;}
  .sbtn:hover{transform:translateY(-3px);box-shadow:0 10px 28px rgba(0,0,0,0.18);}
  .sbtn-dark{background:${DK};}
  .sbtn-orange{background:${O};}
  .sbtn-label{font-size:0.63rem;color:rgba(255,255,255,0.65);letter-spacing:0.04em;}
  .sbtn-name{font-family:'Syne',sans-serif;font-weight:700;font-size:0.88rem;}
  .sbtn-icon{font-size:1.5rem;}
  .stats-row{display:flex;gap:32px;padding-top:20px;border-top:1px solid rgba(0,0,0,0.07);flex-wrap:wrap;}
  .stat-n{font-family:'Syne',sans-serif;font-weight:800;font-size:1.8rem;color:${DK};}
  .stat-l{font-size:0.73rem;color:${GR};margin-top:2px;}

  .hero-vis{position:relative;display:flex;justify-content:center;align-items:center;}
  .hvcard{background:linear-gradient(145deg,rgba(240,124,31,0.08),rgba(26,92,90,0.07));border-radius:28px;padding:36px;position:relative;overflow:hidden;}
  .hvcard::after{content:'';position:absolute;bottom:-40px;right:-40px;width:180px;height:180px;background:${Y};border-radius:50%;opacity:0.1;}
  .htag{position:absolute;background:#fff;border-radius:14px;padding:10px 16px;box-shadow:0 8px 32px rgba(0,0,0,0.1);display:flex;align-items:center;gap:10px;font-size:0.8rem;font-weight:500;animation:float 4s ease-in-out infinite;z-index:10;}
  @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
  .htag-1{top:16px;left:-24px;animation-delay:0s;}
  .htag-2{bottom:36px;right:-24px;animation-delay:1.5s;}
  .htag-sub{font-size:0.67rem;color:${GR};}

  .marquee-wrap{background:${O};padding:14px 0;overflow:hidden;}
  .marquee-inner{display:flex;gap:48px;animation:marquee 25s linear infinite;white-space:nowrap;}
  @keyframes marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}
  .marquee-item{font-family:'Syne',sans-serif;font-weight:700;font-size:0.88rem;color:#fff;letter-spacing:0.08em;text-transform:uppercase;display:flex;align-items:center;gap:12px;}
  .marquee-dot{width:6px;height:6px;background:${Y};border-radius:50%;flex-shrink:0;}

  .section{padding:100px 60px;}
  .sec-label{font-family:'Syne',sans-serif;font-weight:700;font-size:0.72rem;letter-spacing:0.16em;text-transform:uppercase;color:${O};margin-bottom:14px;}
  .sec-title{font-family:'Syne',sans-serif;font-weight:800;font-size:clamp(1.9rem,3.5vw,3rem);line-height:1.12;margin-bottom:14px;}
  .sec-desc{font-size:1rem;color:${GR};line-height:1.8;font-weight:300;max-width:600px;margin-bottom:52px;}

  .cats-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:20px;}
  .cat-card{border-radius:20px;padding:28px 24px;cursor:pointer;transition:transform 0.2s,box-shadow 0.2s;}
  .cat-card:hover{transform:translateY(-6px);box-shadow:0 20px 48px rgba(0,0,0,0.1);}
  .cat-emoji{font-size:2.6rem;margin-bottom:14px;}
  .cat-name{font-family:'Syne',sans-serif;font-weight:700;font-size:1rem;margin-bottom:6px;}
  .cat-count{font-size:0.78rem;color:${GR};}
  .cat-c1{background:linear-gradient(135deg,#FFF3E8,#FFE0C2);}
  .cat-c2{background:linear-gradient(135deg,#E8F5F0,#C8EAE0);}
  .cat-c3{background:linear-gradient(135deg,#FFF8E1,#FDEBC4);}
  .cat-c4{background:linear-gradient(135deg,#F3E8FF,#E5C8FF);}
  .cat-c5{background:linear-gradient(135deg,#E8F0FF,#C8D8FF);}
  .cat-c6{background:linear-gradient(135deg,#FFE8E8,#FFC8C8);}
  .cat-c7{background:linear-gradient(135deg,#E8FFE8,#C8F0C8);}
  .cat-c8{background:linear-gradient(135deg,#FFF0F5,#FFD4E5);}

  .how-section{background:${T};padding:100px 60px;}
  .how-label{font-family:'Syne',sans-serif;font-weight:700;font-size:0.72rem;letter-spacing:0.16em;text-transform:uppercase;color:rgba(255,255,255,0.4);margin-bottom:14px;}
  .how-title{font-family:'Syne',sans-serif;font-weight:800;font-size:clamp(2rem,3.5vw,3rem);color:#fff;margin-bottom:12px;}
  .how-sub{font-size:1rem;color:rgba(255,255,255,0.55);font-weight:300;margin-bottom:64px;max-width:500px;}
  .how-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:2px;}
  .how-card{background:rgba(255,255,255,0.05);padding:44px 36px;border-right:1px solid rgba(255,255,255,0.07);transition:background 0.3s;}
  .how-card:last-child{border-right:none;}
  .how-card:hover{background:rgba(255,255,255,0.09);}
  .how-num{font-family:'Syne',sans-serif;font-weight:800;font-size:4rem;color:rgba(255,255,255,0.06);line-height:1;margin-bottom:16px;}
  .how-icon{font-size:2.4rem;margin-bottom:16px;}
  .how-pill{display:inline-block;padding:4px 14px;border-radius:6px;font-family:'Syne',sans-serif;font-weight:700;font-size:1rem;margin-bottom:10px;}
  .hp-o{background:${O};color:#fff;}
  .hp-y{background:${Y};color:${DK};}
  .hp-w{background:#fff;color:${T};}
  .how-card-title{font-family:'Syne',sans-serif;font-weight:700;font-size:1.1rem;color:#fff;margin-bottom:12px;}
  .how-card-desc{font-size:0.9rem;color:rgba(255,255,255,0.55);line-height:1.75;font-weight:300;}
  .how-detail{margin-top:20px;padding-top:20px;border-top:1px solid rgba(255,255,255,0.07);}
  .how-di{font-size:0.8rem;color:rgba(255,255,255,0.45);margin-bottom:7px;display:flex;align-items:center;gap:8px;}
  .hck{color:${Y};}

  .feat-section{padding:100px 60px;background:#fff;}
  .feat-grid{display:grid;grid-template-columns:1fr 1fr;gap:80px;align-items:center;}
  .feat-item{padding:28px 0;border-bottom:1px solid rgba(0,0,0,0.06);transition:padding-left 0.2s;cursor:default;}
  .feat-item:first-child{border-top:1px solid rgba(0,0,0,0.06);}
  .feat-item:hover{padding-left:8px;}
  .feat-icon-wrap{width:46px;height:46px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:1.4rem;margin-bottom:14px;}
  .fiw-o{background:rgba(240,124,31,0.1);}
  .fiw-t{background:rgba(26,92,90,0.1);}
  .fiw-y{background:rgba(245,197,24,0.15);}
  .feat-name{font-family:'Syne',sans-serif;font-weight:700;font-size:1rem;margin-bottom:8px;}
  .feat-arrow{color:${O};font-size:1.1rem;float:right;transition:transform 0.2s;}
  .feat-item:hover .feat-arrow{transform:translateX(4px);}
  .feat-desc{font-size:0.88rem;color:${GR};line-height:1.7;}
  .feat-big-card{background:linear-gradient(145deg,${T},#0e3a38);border-radius:24px;padding:48px;color:#fff;}
  .feat-big-title{font-family:'Syne',sans-serif;font-weight:800;font-size:1.5rem;margin-bottom:12px;}
  .feat-big-desc{font-size:0.9rem;color:rgba(255,255,255,0.6);line-height:1.75;margin-bottom:36px;font-weight:300;}
  .feat-mini-cards{display:grid;grid-template-columns:1fr 1fr;gap:14px;}
  .feat-mini{background:rgba(255,255,255,0.08);border-radius:14px;padding:18px;border:1px solid rgba(255,255,255,0.1);}
  .feat-mini-icon{font-size:1.4rem;margin-bottom:8px;}
  .feat-mini-label{font-family:'Syne',sans-serif;font-weight:700;font-size:0.82rem;color:#fff;margin-bottom:4px;}
  .feat-mini-val{font-size:0.75rem;color:rgba(255,255,255,0.45);}

  .test-section{padding:100px 60px;background:${OW};}
  .test-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;margin-top:56px;}
  .test-card{background:#fff;border-radius:20px;padding:32px;box-shadow:0 4px 24px rgba(0,0,0,0.05);transition:transform 0.2s,box-shadow 0.2s;}
  .test-card:hover{transform:translateY(-4px);box-shadow:0 16px 48px rgba(0,0,0,0.08);}
  .test-card.featured{background:${T};color:#fff;}
  .test-quote{font-size:2.5rem;color:${O};line-height:1;margin-bottom:12px;}
  .test-card.featured .test-quote{color:${Y};}
  .test-text{font-size:0.92rem;line-height:1.75;color:${GR};margin-bottom:24px;}
  .test-card.featured .test-text{color:rgba(255,255,255,0.7);}
  .test-author{display:flex;align-items:center;gap:12px;}
  .test-avatar{width:44px;height:44px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:1.1rem;font-weight:700;font-family:'Syne',sans-serif;color:#fff;}
  .test-name{font-family:'Syne',sans-serif;font-weight:700;font-size:0.88rem;}
  .test-card.featured .test-name{color:#fff;}
  .test-role{font-size:0.75rem;color:${GR};}
  .test-card.featured .test-role{color:rgba(255,255,255,0.5);}
  .test-stars{color:${Y};font-size:0.85rem;margin-bottom:16px;letter-spacing:2px;}

  .app-section{padding:100px 60px;background:${DK};overflow:hidden;position:relative;}
  .app-section::before{content:'';position:absolute;left:-100px;top:-100px;width:400px;height:400px;border-radius:50%;background:radial-gradient(circle,rgba(240,124,31,0.12) 0%,transparent 70%);}
  .app-grid{display:grid;grid-template-columns:1fr 1fr;gap:80px;align-items:center;position:relative;}
  .app-phones{display:flex;justify-content:center;gap:20px;align-items:flex-start;flex-wrap:wrap;}
  .app-phone{width:165px;border-radius:28px;background:linear-gradient(160deg,#1e1e1e,#2a2a2a);border:2px solid rgba(255,255,255,0.08);overflow:hidden;padding:18px 12px;display:flex;flex-direction:column;gap:9px;}
  .app-phone:first-child{margin-top:40px;}
  .app-screen-top{background:${O};border-radius:12px;padding:13px;color:#fff;}
  .app-screen-title{font-family:'Syne',sans-serif;font-weight:700;font-size:0.68rem;margin-bottom:3px;}
  .app-screen-sub{font-size:0.58rem;opacity:0.7;}
  .app-card-sm{background:rgba(255,255,255,0.05);border-radius:9px;padding:9px;border:1px solid rgba(255,255,255,0.06);}
  .app-card-sm-title{font-family:'Syne',sans-serif;font-weight:700;font-size:0.6rem;color:#fff;margin-bottom:2px;}
  .app-card-sm-sub{font-size:0.54rem;color:rgba(255,255,255,0.4);}
  .app-tag-sm{display:inline-block;padding:2px 7px;border-radius:4px;font-size:0.52rem;font-weight:700;margin-top:4px;}
  .ats-o{background:${O};color:#fff;}
  .ats-y{background:${Y};color:${DK};}
  .ats-t{background:${T};color:#fff;}
  .app-content h2{font-family:'Syne',sans-serif;font-weight:800;font-size:clamp(2rem,3vw,2.8rem);color:#fff;line-height:1.12;margin-bottom:20px;}
  .app-content p{font-size:1rem;color:rgba(255,255,255,0.5);line-height:1.8;font-weight:300;margin-bottom:36px;}
  .app-perks{display:flex;flex-direction:column;gap:14px;margin-bottom:40px;}
  .app-perk{display:flex;align-items:center;gap:14px;}
  .app-perk-icon{width:40px;height:40px;background:rgba(240,124,31,0.12);border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:1rem;flex-shrink:0;}
  .app-perk-text{font-size:0.88rem;color:rgba(255,255,255,0.6);}
  .app-perk-text strong{color:#fff;}

  .partners-section{padding:80px 60px;background:#fff;}
  .partners-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:20px;margin-top:40px;}
  .partner-card{border:1.5px solid rgba(0,0,0,0.07);border-radius:14px;padding:22px;text-align:center;transition:border-color 0.2s,box-shadow 0.2s;}
  .partner-card:hover{border-color:${O};box-shadow:0 4px 20px rgba(240,124,31,0.08);}
  .partner-emoji{font-size:2rem;margin-bottom:8px;}
  .partner-name{font-family:'Syne',sans-serif;font-weight:700;font-size:0.82rem;}
  .partner-type{font-size:0.7rem;color:${GR};margin-top:3px;}

  /* ABOUT */
  .about-hero{padding:140px 60px 80px;background:${DK};position:relative;overflow:hidden;}
  .about-hero::before{content:'';position:absolute;right:-100px;top:-100px;width:500px;height:500px;border-radius:50%;background:radial-gradient(circle,rgba(240,124,31,0.1) 0%,transparent 70%);}
  .about-hero-grid{display:grid;grid-template-columns:1fr 1fr;gap:80px;align-items:center;position:relative;}
  .about-hero h1{font-family:'Syne',sans-serif;font-weight:800;font-size:clamp(2.5rem,4.5vw,4.2rem);color:#fff;line-height:1.06;margin-bottom:24px;}
  .about-hero p{font-size:1rem;color:rgba(255,255,255,0.55);line-height:1.8;font-weight:300;}
  .ah-cards{display:flex;flex-direction:column;gap:16px;}
  .ah-card{background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.08);border-radius:16px;padding:24px 28px;}
  .ah-card-icon{font-size:1.6rem;margin-bottom:10px;}
  .ah-card-title{font-family:'Syne',sans-serif;font-weight:700;font-size:0.95rem;color:#fff;margin-bottom:6px;}
  .ah-card-desc{font-size:0.83rem;color:rgba(255,255,255,0.45);line-height:1.65;}
  .numbers-band{padding:0 60px;transform:translateY(-50px);}
  .numbers-inner{background:${O};border-radius:24px;padding:52px;display:grid;grid-template-columns:repeat(4,1fr);}
  .num-item{text-align:center;padding:0 20px;border-right:1px solid rgba(255,255,255,0.2);}
  .num-item:last-child{border-right:none;}
  .num-val{font-family:'Syne',sans-serif;font-weight:800;font-size:2.4rem;color:#fff;margin-bottom:6px;}
  .num-label{font-size:0.78rem;color:rgba(255,255,255,0.65);}
  .story-section{padding:60px 60px 100px;}
  .story-grid{display:grid;grid-template-columns:1fr 1fr;gap:80px;align-items:start;}
  .story-content h2{font-family:'Syne',sans-serif;font-weight:800;font-size:clamp(2rem,3vw,2.6rem);margin-bottom:20px;line-height:1.15;}
  .story-content p{font-size:0.97rem;color:${GR};line-height:1.85;margin-bottom:18px;font-weight:300;}
  .timeline{position:relative;padding-left:32px;}
  .timeline::before{content:'';position:absolute;left:9px;top:8px;bottom:8px;width:2px;background:linear-gradient(to bottom,${O},${T});}
  .tl-item{position:relative;margin-bottom:36px;}
  .tl-dot{position:absolute;left:-30px;top:4px;width:14px;height:14px;background:${O};border-radius:50%;border:3px solid ${OW};}
  .tl-year{font-family:'Syne',sans-serif;font-weight:700;font-size:0.75rem;color:${O};letter-spacing:0.08em;margin-bottom:4px;}
  .tl-title{font-family:'Syne',sans-serif;font-weight:700;font-size:1rem;margin-bottom:6px;}
  .tl-desc{font-size:0.85rem;color:${GR};line-height:1.65;}
  .values-section{padding:100px 60px;background:${OW};}
  .values-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:28px;margin-top:56px;}
  .val-card{background:#fff;border-radius:20px;padding:36px;transition:transform 0.2s,box-shadow 0.2s;}
  .val-card:hover{transform:translateY(-4px);box-shadow:0 16px 48px rgba(0,0,0,0.08);}
  .val-card.bc-o{border-bottom:4px solid ${O};}
  .val-card.bc-t{border-bottom:4px solid ${T};}
  .val-card.bc-y{border-bottom:4px solid ${Y};}
  .val-icon{font-size:2rem;margin-bottom:18px;}
  .val-name{font-family:'Syne',sans-serif;font-weight:700;font-size:1rem;margin-bottom:10px;}
  .val-desc{font-size:0.87rem;color:${GR};line-height:1.7;}
  .team-section{padding:100px 60px;background:#fff;}
  .team-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:24px;margin-top:56px;}
  .team-card{text-align:center;padding:32px 20px;border-radius:20px;background:${OW};transition:transform 0.2s,box-shadow 0.2s;}
  .team-card:hover{transform:translateY(-4px);box-shadow:0 16px 40px rgba(0,0,0,0.08);}
  .team-av{width:72px;height:72px;border-radius:50%;margin:0 auto 14px;display:flex;align-items:center;justify-content:center;font-family:'Syne',sans-serif;font-weight:800;font-size:1.4rem;color:#fff;}
  .team-name{font-family:'Syne',sans-serif;font-weight:700;font-size:0.95rem;margin-bottom:4px;}
  .team-role{font-size:0.78rem;color:${O};font-weight:600;margin-bottom:10px;}
  .team-bio{font-size:0.78rem;color:${GR};line-height:1.6;}
  .faq-section{padding:100px 60px;background:${OW};}
  .faq-grid{display:grid;grid-template-columns:1fr 1fr;gap:60px;align-items:start;margin-top:56px;}
  .faq-list{display:flex;flex-direction:column;gap:14px;}
  .faq-item{background:#fff;border-radius:14px;overflow:hidden;border:1px solid rgba(0,0,0,0.06);}
  .faq-q{padding:18px 22px;display:flex;justify-content:space-between;align-items:center;cursor:pointer;font-family:'Syne',sans-serif;font-weight:600;font-size:0.9rem;transition:background 0.2s;}
  .faq-q:hover{background:${OW};}
  .faq-toggle{color:${O};font-size:1.3rem;font-weight:300;transition:transform 0.3s;line-height:1;}
  .faq-toggle.open{transform:rotate(45deg);}
  .faq-a{padding:0 22px 18px;font-size:0.87rem;color:${GR};line-height:1.75;}
  .faq-promo{background:${T};border-radius:20px;padding:40px;position:sticky;top:100px;}
  .faq-promo-title{font-family:'Syne',sans-serif;font-weight:800;font-size:1.4rem;color:#fff;margin-bottom:12px;}
  .faq-promo-desc{font-size:0.9rem;color:rgba(255,255,255,0.6);line-height:1.7;margin-bottom:28px;font-weight:300;}

  /* CONTACT */
  .contact-hero{padding:140px 60px 80px;background:${OW};}
  .contact-hero-grid{display:grid;grid-template-columns:1fr 1fr;gap:80px;align-items:center;}
  .contact-hero h1{font-family:'Syne',sans-serif;font-weight:800;font-size:clamp(2.5rem,4vw,3.8rem);line-height:1.08;margin-bottom:20px;}
  .contact-hero p{font-size:1rem;color:${GR};line-height:1.8;font-weight:300;}
  .contact-quick-cards{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:32px;}
  .cqc{background:#fff;border-radius:16px;padding:22px;box-shadow:0 4px 20px rgba(0,0,0,0.05);}
  .cqc.blo{border-left:4px solid ${O};}
  .cqc.blt{border-left:4px solid ${T};}
  .cqc.bly{border-left:4px solid ${Y};}
  .cqc.blp{border-left:4px solid #9B59B6;}
  .cqc-icon{font-size:1.5rem;margin-bottom:8px;}
  .cqc-title{font-family:'Syne',sans-serif;font-weight:700;font-size:0.85rem;margin-bottom:4px;}
  .cqc-desc{font-size:0.75rem;color:${GR};line-height:1.5;}
  .contact-main{padding:80px 60px 100px;}
  .contact-main-grid{display:grid;grid-template-columns:1fr 1.4fr;gap:60px;align-items:start;}
  .info-card{background:${T};border-radius:24px;padding:44px;color:#fff;position:sticky;top:100px;}
  .info-card-title{font-family:'Syne',sans-serif;font-weight:800;font-size:1.4rem;margin-bottom:8px;}
  .info-card-sub{font-size:0.88rem;color:rgba(255,255,255,0.5);margin-bottom:36px;font-weight:300;}
  .info-detail{display:flex;gap:14px;align-items:flex-start;margin-bottom:24px;}
  .info-detail-icon{width:40px;height:40px;background:rgba(255,255,255,0.1);border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:0.95rem;flex-shrink:0;}
  .info-detail-label{font-size:0.68rem;color:rgba(255,255,255,0.4);letter-spacing:0.06em;margin-bottom:3px;text-transform:uppercase;}
  .info-detail-val{font-family:'Syne',sans-serif;font-weight:600;font-size:0.88rem;line-height:1.45;color:#fff;}
  .info-hours{margin-top:24px;padding-top:24px;border-top:1px solid rgba(255,255,255,0.1);}
  .info-hours-title{font-family:'Syne',sans-serif;font-weight:700;font-size:0.82rem;color:#fff;margin-bottom:12px;}
  .info-hr-row{display:flex;justify-content:space-between;font-size:0.8rem;margin-bottom:6px;}
  .ihr-day{color:rgba(255,255,255,0.45);}
  .ihr-time{color:rgba(255,255,255,0.7);font-weight:500;}
  .info-social{display:flex;gap:10px;margin-top:28px;}
  .isoc{width:38px;height:38px;background:rgba(255,255,255,0.1);border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:0.9rem;cursor:pointer;transition:background 0.2s;}
  .isoc:hover{background:${O};}
  .form-wrap{background:#fff;border-radius:24px;padding:48px;box-shadow:0 8px 40px rgba(0,0,0,0.06);}
  .form-title{font-family:'Syne',sans-serif;font-weight:800;font-size:1.4rem;margin-bottom:6px;}
  .form-sub{font-size:0.88rem;color:${GR};margin-bottom:32px;}
  .form-row{display:grid;grid-template-columns:1fr 1fr;gap:16px;}
  .fg{display:flex;flex-direction:column;gap:8px;margin-bottom:20px;}
  .fl{font-family:'Syne',sans-serif;font-weight:600;font-size:0.76rem;letter-spacing:0.05em;color:${DK};}
  .fi,.fta,.fsel{padding:13px 17px;border:1.5px solid rgba(0,0,0,0.1);border-radius:10px;font-family:'DM Sans',sans-serif;font-size:0.9rem;color:${DK};background:${OW};outline:none;transition:border-color 0.2s,box-shadow 0.2s;width:100%;}
  .fi:focus,.fta:focus,.fsel:focus{border-color:${O};box-shadow:0 0 0 3px rgba(240,124,31,0.12);}
  .fta{resize:vertical;min-height:130px;}
  .fsel{appearance:none;cursor:pointer;}
  .sub-btn{padding:15px 36px;background:${O};border:none;border-radius:10px;color:#fff;font-family:'Syne',sans-serif;font-weight:700;font-size:0.9rem;letter-spacing:0.06em;text-transform:uppercase;cursor:pointer;transition:all 0.2s;width:100%;}
  .sub-btn:hover{background:#d96b10;box-shadow:0 8px 28px rgba(240,124,31,0.35);transform:translateY(-2px);}

  .newsletter-section{padding:100px 60px;background:${DK};text-align:center;}
  .nl-title{font-family:'Syne',sans-serif;font-weight:800;font-size:clamp(2rem,3vw,2.8rem);color:#fff;margin-bottom:14px;}
  .nl-desc{font-size:1rem;color:rgba(255,255,255,0.45);margin-bottom:36px;font-weight:300;}
  .nl-form{display:flex;gap:12px;max-width:500px;margin:0 auto;}
  .nl-input{flex:1;padding:14px 20px;border:1.5px solid rgba(255,255,255,0.1);border-radius:10px;background:rgba(255,255,255,0.06);color:#fff;font-family:'DM Sans',sans-serif;font-size:0.9rem;outline:none;transition:border-color 0.2s;}
  .nl-input::placeholder{color:rgba(255,255,255,0.3);}
  .nl-input:focus{border-color:${O};}
  .nl-btn{padding:14px 28px;background:${O};border:none;border-radius:10px;color:#fff;font-family:'Syne',sans-serif;font-weight:700;font-size:0.85rem;cursor:pointer;white-space:nowrap;transition:background 0.2s;}
  .nl-btn:hover{background:#d96b10;}

  .footer{background:#0a0a0a;padding:70px 60px 40px;}
  .footer-top{display:grid;grid-template-columns:1.5fr 1fr 1fr 1fr;gap:60px;margin-bottom:60px;}
  .footer-brand-name{font-family:'Syne',sans-serif;font-weight:800;font-size:1.5rem;color:${O};margin-bottom:8px;}
  .footer-brand-sub{font-size:0.75rem;color:rgba(255,255,255,0.25);margin-bottom:16px;letter-spacing:0.08em;text-transform:uppercase;}
  .footer-brand-desc{font-size:0.82rem;color:rgba(255,255,255,0.35);line-height:1.7;max-width:240px;}
  .footer-col-title{font-family:'Syne',sans-serif;font-weight:700;font-size:0.8rem;letter-spacing:0.1em;text-transform:uppercase;color:rgba(255,255,255,0.3);margin-bottom:20px;}
  .footer-link-list{list-style:none;display:flex;flex-direction:column;gap:12px;}
  .footer-link-list a{font-size:0.83rem;color:rgba(255,255,255,0.38);text-decoration:none;cursor:pointer;transition:color 0.2s;}
  .footer-link-list a:hover{color:${O};}
  .footer-bottom{padding-top:32px;border-top:1px solid rgba(255,255,255,0.06);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:20px;}
  .footer-copy{font-size:0.78rem;color:rgba(255,255,255,0.2);}
  .footer-bl{display:flex;gap:24px;flex-wrap:wrap;}
  .footer-bl a{font-size:0.78rem;color:rgba(255,255,255,0.22);cursor:pointer;text-decoration:none;transition:color 0.2s;}
  .footer-bl a:hover{color:${O};}
  .footer-store-row{display:flex;gap:10px;margin-top:20px;flex-wrap:wrap;}

  .fade-up{opacity:1;transform:none;}
  .visible{opacity:1;}
  .page{animation:pageIn 0.45s ease;}
  @keyframes pageIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}

  @media(max-width:1200px){
    .cats-grid{grid-template-columns:repeat(3,1fr);}
    .team-grid{grid-template-columns:repeat(2,1fr);}
    .values-grid{grid-template-columns:repeat(2,1fr);}
  }

  @media(max-width:1024px){
    .feat-grid{grid-template-columns:1fr;gap:40px;}
    .test-grid{grid-template-columns:repeat(2,1fr);}
    .partners-grid{grid-template-columns:repeat(3,1fr);}
    .story-grid{grid-template-columns:1fr;gap:40px;}
  }

  @media(max-width:900px){
    .nav{padding:16px 20px;}
    .nav-links{display:none;}
    .hero,.about-hero-grid,.contact-hero-grid,.story-grid,.feat-grid,.app-grid,.contact-main-grid,.footer-top{grid-template-columns:1fr;gap:36px;}
    .hero,.section,.how-section,.feat-section,.test-section,.app-section,.partners-section,.about-hero,.story-section,.values-section,.team-section,.faq-section,.contact-hero,.contact-main,.newsletter-section,.footer,.numbers-band{padding-left:20px;padding-right:20px;}
    .cats-grid,.how-grid,.test-grid,.team-grid,.values-grid,.faq-grid,.contact-quick-cards{grid-template-columns:1fr;}
    .partners-grid{grid-template-columns:repeat(2,1fr);}
    .numbers-inner{grid-template-columns:repeat(2,1fr);gap:24px;}
    .form-row{grid-template-columns:1fr;}
    .hero-vis{display:none;}
    .nl-form{flex-direction:column;}
    .footer-bottom{flex-direction:column;gap:16px;text-align:center;}
    .footer-top{grid-template-columns:1fr;gap:30px;}
  }

  @media(max-width:768px){
    .hero{padding-top:100px;}
    .h1{font-size:clamp(2.2rem,8vw,3rem);}
    .stats-row{gap:20px;}
    .stat-n{font-size:1.4rem;}
    .cats-grid{grid-template-columns:1fr 1fr;}
    .how-grid{grid-template-columns:1fr;}
    .how-card{padding:30px 20px;}
    .test-grid{grid-template-columns:1fr;}
    .team-grid{grid-template-columns:1fr;}
    .values-grid{grid-template-columns:1fr;}
    .faq-grid{grid-template-columns:1fr;gap:30px;}
    .faq-promo{position:static;}
    .numbers-band{transform:translateY(-30px);}
    .numbers-inner{padding:30px 20px;}
    .info-card{position:static;}
  }

  @media(max-width:480px){
    .nav{padding:12px 16px;}
    .logo-text{font-size:1.2rem;}
    .logo-sub{font-size:0.5rem;}
    .nav-cta{padding:8px 16px;font-size:0.7rem;}
    .badge{padding:4px 12px;}
    .badge-text{font-size:0.7rem;}
    .hero{padding:100px 16px 60px;}
    .section{padding:60px 16px;}
    .how-section{padding:60px 16px;}
    .feat-section{padding:60px 16px;}
    .test-section{padding:60px 16px;}
    .app-section{padding:60px 16px;}
    .partners-section{padding:60px 16px;}
    .about-hero{padding:100px 16px 60px;}
    .story-section{padding:40px 16px 60px;}
    .values-section{padding:60px 16px;}
    .team-section{padding:60px 16px;}
    .faq-section{padding:60px 16px;}
    .contact-hero{padding:100px 16px 60px;}
    .contact-main{padding:60px 16px;}
    .newsletter-section{padding:60px 16px;}
    .footer{padding:50px 16px 30px;}
    .cats-grid{grid-template-columns:1fr;}
    .cat-card{padding:20px;}
    .stats-row{flex-direction:column;gap:15px;}
    .numbers-inner{grid-template-columns:1fr;}
    .num-item{border-right:none;border-bottom:1px solid rgba(255,255,255,0.2);padding:15px 0;}
    .num-item:last-child{border-bottom:none;}
    .form-wrap{padding:30px 20px;}
    .info-card{padding:30px 20px;}
    .contact-quick-cards{grid-template-columns:1fr;}
  }
`;

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="faq-item">
      <div className="faq-q" onClick={() => setOpen(!open)}>
        <span>{q}</span>
        <span className={`faq-toggle${open ? " open" : ""}`}>+</span>
      </div>
      {open && <div className="faq-a">{a}</div>}
    </div>
  );
}

const DeliverySVG = () => (
  <svg width="100%" viewBox="0 0 440 360" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="220" cy="180" r="165" fill={O} opacity="0.05" />
    <rect x="50" y="110" width="148" height="188" rx="14" fill={O} />
    <rect x="66" y="96" width="116" height="28" rx="8" fill="#d96b10" />
    <rect x="88" y="84" width="22" height="22" rx="5" fill="#c05e0e" />
    <rect x="128" y="84" width="22" height="22" rx="5" fill="#c05e0e" />
    <text x="124" y="200" textAnchor="middle" fontFamily="Syne" fontWeight="800" fontSize="13" fill="white">marice</text>
    <text x="124" y="222" textAnchor="middle" fontFamily="DM Sans" fontSize="10" fill="rgba(255,255,255,0.75)">Your order is ready! 🎉</text>
    <rect x="66" y="238" width="116" height="46" rx="8" fill="rgba(255,255,255,0.1)" />
    <text x="124" y="268" textAnchor="middle" fontSize="22" fill="white">🍛</text>
    <circle cx="312" cy="186" r="30" fill="#FBBF7A" />
    <ellipse cx="312" cy="176" rx="30" ry="22" fill={T} />
    <rect x="284" y="212" width="56" height="42" rx="10" fill={T} />
    <ellipse cx="356" cy="198" rx="13" ry="11" fill="#FBBF7A" transform="rotate(-20 356 198)" />
    <rect x="256" y="260" width="112" height="46" rx="10" fill="#CC5500" />
    <polygon points="256,260 300,226 378,226 378,260" fill={O} />
    <circle cx="268" cy="310" r="28" fill={DK} />
    <circle cx="268" cy="310" r="17" fill="#2a2a2a" />
    <circle cx="355" cy="310" r="28" fill={DK} />
    <circle cx="355" cy="310" r="17" fill="#2a2a2a" />
    <rect x="362" y="230" width="62" height="58" rx="10" fill={O} />
    <text x="393" y="264" textAnchor="middle" fontFamily="Syne" fontWeight="800" fontSize="9" fill="white">Marice</text>
  </svg>
);

const StoreButtons = ({ style = {} }) => (
  <div className="store-row" style={style}>
    <a href="https://apps.apple.com" target="_blank" rel="noopener noreferrer" className="sbtn sbtn-dark">
      <span className="sbtn-icon">🍎</span>
      <div><div className="sbtn-label">Download on the</div><div className="sbtn-name">App Store</div></div>
    </a>
    <a href="https://play.google.com/store" target="_blank" rel="noopener noreferrer" className="sbtn sbtn-orange">
      <span className="sbtn-icon">▶</span>
      <div><div className="sbtn-label">Get it on</div><div className="sbtn-name">Google Play</div></div>
    </a>
  </div>
);

const Logo = ({ onClick }) => (
  <div className="logo" onClick={onClick}>
    <svg width="38" height="38" viewBox="0 0 38 38" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="19" cy="19" r="19" fill={O} opacity="0.12" />
      <rect x="9" y="13" width="20" height="16" rx="4" fill={O} />
      <path d="M14 13V11Q14 8 19 8Q24 8 24 11V13" stroke={O} strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <circle cx="15.5" cy="21.5" r="1.6" fill="white" />
      <circle cx="22.5" cy="21.5" r="1.6" fill="white" />
      <path d="M15.5 25Q19 27.5 22.5 25" stroke="white" strokeWidth="1.6" fill="none" strokeLinecap="round" />
    </svg>
    <div>
      <div className="logo-text">Marice</div>
      <div className="logo-sub">Built for everyday life</div>
    </div>
  </div>
);

export default function App() {
  const [page, setPage] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [nlDone, setNlDone] = useState(false);
  const [nlEmail, setNlEmail] = useState("");

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [page]);

  const nav = (p) => { setPage(p); setSubmitted(false); };

  const CATS = [
    { e:"🍛", n:"Local Dishes", c:120, bg:"cat-c1" }, { e:"🍔", n:"Burgers & Grills", c:84, bg:"cat-c2" },
    { e:"🍕", n:"Pizza & Pasta", c:67, bg:"cat-c3" }, { e:"🥗", n:"Healthy Bowls", c:53, bg:"cat-c4" },
    { e:"🍜", n:"Noodles & Soups", c:45, bg:"cat-c5" }, { e:"🍗", n:"Chicken Spots", c:98, bg:"cat-c6" },
    { e:"🧃", n:"Drinks & Shakes", c:72, bg:"cat-c7" }, { e:"🧁", n:"Pastries & Sweets", c:39, bg:"cat-c8" },
  ];
  const TESTS = [
    { text:"I've tried every food app in Aba and nothing comes close to Marice. My order is always hot, always on time, and the riders are incredibly professional. I order at least four times a week now — it's become part of my routine.", name:"Adaeze O.", role:"Aba Island Customer", init:"A", bg:O, stars:5, featured:true },
    { text:"The real-time tracking feature is so accurate it's almost scary. I can tell exactly when my food will arrive. My lunch breaks have become something I actually look forward to now.", name:"Emeka T.", role:"Lekki, Aba", init:"E", bg:T, stars:5 },
    { text:"As a restaurant owner, Marice has completely transformed our business. Our delivery orders have tripled since we joined their platform. The onboarding team was extremely supportive throughout.", name:"Funmilayo A.", role:"Restaurant Partner", init:"F", bg:"#9B59B6", stars:5 },
    { text:"I'm a student and Marice's discounts are a lifesaver. The app is super easy to use and the variety of local food options keeps me from missing my mum's cooking while on campus.", name:"Tobenna I.", role:"University of Aba", init:"T", bg:"#E67E22", stars:5 },
    { text:"The Marice corporate plan for our office has been brilliant. Our team gets their meals delivered reliably every day. It's saved us enormous time managing lunch for 40+ staff members.", name:"Chisom B.", role:"HR Manager, Victoria Island", init:"C", bg:"#27AE60", stars:5 },
    { text:"What I appreciate most is how Marice handles issues. I once had a wrong order and within 10 minutes they had a replacement on the way with a complimentary drink. That's real customer service.", name:"Ngozi R.", role:"Ikeja, Aba", init:"N", bg:"#E74C3C", stars:5 },
  ];
  const PARTNERS = [
    { e:"🏪", n:"Chicken Republic", t:"Fast Food" }, { e:"🍽️", n:"The Place", t:"Local Cuisine" },
    { e:"🥘", n:"Mama Cass", t:"Nigerian Food" }, { e:"🍔", n:"Tastee Fried Chicken", t:"Fast Food" },
    { e:"🧁", n:"Cakes & Cream", t:"Bakery" }, { e:"🥗", n:"Salad Bar NG", t:"Healthy" },
    { e:"🍜", n:"Noodle House", t:"Asian Cuisine" }, { e:"🍕", n:"Pizza Hut Nigeria", t:"Pizza" },
    { e:"🍗", n:"Mr Biggs", t:"Fast Food" }, { e:"☕", n:"Café Neo", t:"Coffee & Drinks" },
  ];
  const VALUES = [
    { i:"⚡", n:"Speed First", d:"We obsess over delivery time. Our logistics network is designed to get food from kitchen to doorstep in under 30 minutes, every single time.", bc:"bc-o" },
    { i:"❤️", n:"Customer Love", d:"Every product decision is made with our customers in mind. We read every review, respond to every complaint, and celebrate every compliment.", bc:"bc-t" },
    { i:"🤝", n:"Community Power", d:"We believe in lifting local restaurants and riders. When they win, our communities win. That's not just a slogan — it's exactly how we operate.", bc:"bc-y" },
    { i:"🛡️", n:"Radical Transparency", d:"No hidden fees. No surprise charges. We show you exactly what you pay for and why. Trust is something we earn with every single delivery.", bc:"bc-o" },
    { i:"🌱", n:"Sustainable Growth", d:"We're building for the long term — responsible expansion, fair pay for riders, and environmentally conscious packaging in everything we do.", bc:"bc-t" },
    { i:"🔥", n:"Always Improving", d:"Marice today is better than Marice yesterday. We push weekly updates, iterate on feedback, and genuinely never settle for 'good enough'.", bc:"bc-y" },
  ];
  const TEAM = [
    { n:"Olu Adeyemi", r:"Founder & CEO", b:"Former logistics engineer at Jumia. Founded Marice to solve the last-mile delivery problem that affects millions of Nigerians every day.", bg:"#E74C3C", i:"O" },
    { n:"Amara Obi", r:"Chief Product Officer", b:"Built consumer apps used by 5M+ people. Joined Marice to design an ordering experience so seamless it feels effortless.", bg:T, i:"A" },
    { n:"Kemi Lawal", r:"Head of Operations", b:"10 years of supply chain experience across West Africa. Oversees 200+ delivery riders and 500+ restaurant partnerships daily.", bg:O, i:"K" },
    { n:"Tunde Bello", r:"Head of Technology", b:"Full-stack engineer and systems architect. Leads a team of 20 building the infrastructure behind every fast delivery we make.", bg:"#9B59B6", i:"T" },
  ];
  const FAQS = [
    { q:"How fast is delivery on average?", a:"Our average delivery time is 25–35 minutes depending on your location and restaurant. We display a live estimated time before checkout so there are never any surprises." },
    { q:"Which areas does Marice currently serve?", a:"Marice currently operates across Aba — including Victoria Island, Lekki, Ikeja, Surulere, Yaba, Ikoyi, and surrounding areas. We're expanding to Abuja and Port Harcourt in the coming months." },
    { q:"Is there a minimum order amount?", a:"There is a minimum order of ₦1,500 per transaction. This helps us ensure delivery quality, fair rider compensation, and consistent service standards across our network." },
    { q:"How does live order tracking work?", a:"After placing your order, the app shows a live map with your rider's GPS location in real time. You'll also receive push notifications at every stage — confirmed, preparing, picked up, and nearly at your door." },
    { q:"What happens if my order is wrong or incomplete?", a:"Contact our support team immediately through the app chat. We'll either re-dispatch missing items or issue a full refund, usually resolved within 15 minutes of your report." },
    { q:"How do I become a restaurant partner?", a:"Visit our Contact page and select 'Restaurant Partner' or email partners@marice.ng directly. Our dedicated partnership team will have you onboarded within 3–5 business days." },
  ];

  const Marquee = () => {
    const items = ["Order","Eat","Do It Again","Fast Delivery","500+ Restaurants","Real-Time Tracking","4.9★ Rated","10,000+ Happy Customers"];
    const all = [...items,...items];
    return (
      <div className="marquee-wrap">
        <div className="marquee-inner">
          {all.map((t,i) => <span key={i} className="marquee-item">{t}<span className="marquee-dot"/></span>)}
        </div>
      </div>
    );
  };

  const Newsletter = () => (
    <section className="newsletter-section">
      {nlDone ? (
        <div>
          <div style={{fontSize:"2.5rem",marginBottom:12}}>🎉</div>
          <div style={{fontFamily:"Syne",fontWeight:800,fontSize:"1.6rem",color:"#fff",marginBottom:8}}>You're on the list!</div>
          <div style={{color:"rgba(255,255,255,0.45)"}}>Expect exclusive deals, new restaurant drops, and app updates soon.</div>
        </div>
      ) : (
        <>
          <div className="sec-label" style={{color:O,display:"block",textAlign:"center"}}>Stay Connected</div>
          <div className="nl-title">Get exclusive deals &<br/>be the first to know</div>
          <div className="nl-desc">Join 15,000+ food lovers who get weekly deals, new restaurant drops and app updates straight to their inbox. No spam, ever.</div>
          <div className="nl-form">
            <input className="nl-input" type="email" placeholder="Your email address" value={nlEmail} onChange={e => setNlEmail(e.target.value)}/>
            <button className="nl-btn" onClick={() => { if (nlEmail) setNlDone(true); }}>Subscribe →</button>
          </div>
        </>
      )}
    </section>
  );

  const Footer = () => (
    <footer className="footer">
      <div className="footer-top">
        <div>
          <div className="footer-brand-name">Marice</div>
          <div className="footer-brand-sub">Built for everyday life</div>
          <div className="footer-brand-desc">Nigeria's most reliable food delivery platform. Order from your favourite restaurants and get it hot and fresh to your door.</div>
          <div className="footer-store-row">
            <a href="https://apps.apple.com" target="_blank" rel="noopener noreferrer" className="sbtn sbtn-dark" style={{padding:"9px 14px"}}>
              <span style={{fontSize:"1.1rem"}}>🍎</span>
              <div><div className="sbtn-label">App Store</div></div>
            </a>
            <a href="https://play.google.com/store" target="_blank" rel="noopener noreferrer" className="sbtn sbtn-orange" style={{padding:"9px 14px"}}>
              <span style={{fontSize:"1.1rem"}}>▶</span>
              <div><div className="sbtn-label">Google Play</div></div>
            </a>
          </div>
        </div>
        {[
          { t:"Company", l:[["Home","home"],["About Us","about"],["Contact Us","contact"],["Blog","#"],["Careers","#"]] },
          { t:"Services", l:[["Order Food","home"],["Corporate Meals","contact"],["Partner With Us","contact"],["Gift Cards","#"],["Catering","contact"]] },
          { t:"Support", l:[["Help Centre","contact"],["Track Order","home"],["Refund Policy","#"],["Privacy Policy","#"],["Terms of Service","#"]] },
        ].map(col => (
          <div key={col.t}>
            <div className="footer-col-title">{col.t}</div>
            <ul className="footer-link-list">
              {col.l.map(([label, target]) => (
                <li key={label}><a onClick={() => target !== "#" && nav(target)}>{label}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="footer-bottom">
        <div className="footer-copy">© {new Date().getFullYear()} Marice Nigeria Ltd. All rights reserved.</div>
        <div className="footer-bl">
          <a>Privacy Policy</a><a>Terms of Service</a><a>Cookie Policy</a>
        </div>
      </div>
    </footer>
  );

  /* ═══════════════════ HOME ═══════════════════ */
  const HomePage = () => (
    <>
      <section className="hero">
        <div>
          <div className="badge fade-up visible">
            <span className="badge-dot"/><span className="badge-text">Now live across Aba, Nigeria 🇳🇬</span>
          </div>
          <h1 className="h1 fade-up visible">
            Hungry?<br/>We're <span className="acc-o">already</span><br/>
            <span className="acc-t">on the way.</span>
          </h1>
          <p className="hero-p fade-up visible">
            Marice connects you to hundreds of local restaurants and delivers your favourite meals hot, fast, and fresh — straight to your doorstep in under 30 minutes. No fuss, no waiting, no cold food.
          </p>
          <StoreButtons />
          <div className="stats-row fade-up visible">
            {[["10k+","Orders Delivered"],["500+","Restaurants"],["< 30min","Avg. Delivery"],["4.9 ★","App Rating"]].map(([n,l]) => (
              <div key={l}><div className="stat-n">{n}</div><div className="stat-l">{l}</div></div>
            ))}
          </div>
        </div>
        <div className="hero-vis fade-up visible">
          <div className="hvcard">
            <DeliverySVG />
            <div className="htag htag-1">
              <span style={{fontSize:"1.2rem"}}>⚡</span>
              <div><div style={{fontWeight:700}}>Express Delivery</div><div className="htag-sub">Avg. 28 mins today</div></div>
            </div>
            <div className="htag htag-2">
              <span style={{fontSize:"1.2rem"}}>⭐</span>
              <div><div style={{fontWeight:700}}>4.9 / 5.0</div><div className="htag-sub">12,400 reviews</div></div>
            </div>
          </div>
        </div>
      </section>

      <Marquee />

      {/* CATEGORIES */}
      <section className="section">
        <div className="sec-label fade-up">What Are You Craving?</div>
        <h2 className="sec-title fade-up">Explore 8 cuisine<br/>categories</h2>
        <p className="sec-desc fade-up">
          From classic Nigerian jollof rice to international favourites — browse over 500 restaurants across 8 cuisine categories and find exactly what you're in the mood for, any time of day.
        </p>
        <div className="cats-grid fade-up">
          {CATS.map(c => (
            <div key={c.n} className={`cat-card ${c.bg}`}>
              <div className="cat-emoji">{c.e}</div>
              <div className="cat-name">{c.n}</div>
              <div className="cat-count">{c.c}+ restaurants</div>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="how-section">
        <div className="how-label">How It Works</div>
        <h2 className="how-title">From craving to your<br/>door in 3 simple steps</h2>
        <p className="how-sub">We've removed every friction point from the ordering experience. It really is as simple as tap, wait, and enjoy your meal.</p>
        <div className="how-grid">
          {[
            { num:"01", i:"📱", pill:"Order", pc:"hp-o", title:"Browse & Order in Seconds",
              desc:"Open the Marice app, discover restaurants near you, pick your meals, and checkout in under 2 minutes. Our smart algorithm learns your preferences and surfaces your favourites automatically.",
              dets:["Filter by cuisine, rating or delivery time","See real estimated delivery times upfront","Apply discount codes & redeem loyalty points","Saved addresses for lightning-fast reorder"] },
            { num:"02", i:"👨‍🍳", pill:"Eat", pc:"hp-y", title:"We Handle Everything Else",
              desc:"Your order goes straight to the kitchen the moment you confirm. A trained Marice rider picks it up the second it's ready and heads straight to you — insulated bag and all, to keep every meal piping hot.",
              dets:["Live GPS rider tracking on the map","Automatic SMS & push notifications","Contactless delivery always available","Temperature-maintained insulated packaging"] },
            { num:"03", i:"🔁", pill:"Do it Again", pc:"hp-w", title:"One Tap to Repeat",
              desc:"Love what you ordered? So do we. Reorder any previous meal with a single tap from your order history. Earn Marice Reward Points on every order and redeem them for free food and exclusive discounts.",
              dets:["One-tap reorder from full history","Earn 1 point per every ₦100 spent","Share group orders with friends & family","Rate meals to personalise your feed"] },
          ].map(s => (
            <div key={s.num} className="how-card fade-up">
              <div className="how-num">{s.num}</div>
              <div className="how-icon">{s.i}</div>
              <div className={`how-pill ${s.pc}`}>{s.pill}</div>
              <div className="how-card-title">{s.title}</div>
              <div className="how-card-desc">{s.desc}</div>
              <div className="how-detail">
                {s.dets.map(d => <div key={d} className="how-di"><span className="hck">✓</span>{d}</div>)}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section className="feat-section">
        <div className="feat-grid">
          <div>
            <div className="sec-label fade-up">Why Choose Marice</div>
            <h2 className="sec-title fade-up">Everything you need<br/>in one food app</h2>
            <p className="sec-desc fade-up" style={{marginBottom:36}}>We didn't just build another food delivery app. We built the one we wished existed — thoughtful, deeply reliable, and built specifically for how Nigerians eat and live.</p>
            <div className="">
              {[
                { i:"🗺️", ic:"fiw-o", n:"Real-Time Live GPS Tracking", d:"Watch your rider move on a live map from the moment they pick up your order. No more anxious waiting — you'll know exactly when food arrives down to the minute." },
                { i:"💳", ic:"fiw-t", n:"Multiple Payment Methods", d:"Pay with card, bank transfer, USSD, or your Marice Wallet. We support all major Nigerian banks and Apple Pay — a checkout that genuinely fits your lifestyle." },
                { i:"🎁", ic:"fiw-y", n:"Loyalty Rewards & Weekly Deals", d:"Earn Marice Points on every single order and redeem them for free meals. Plus unlock exclusive partner restaurant discounts available only through the Marice app." },
                { i:"🏢", ic:"fiw-o", n:"Corporate & Group Orders", d:"Feeding your whole team? Marice Corporate lets you manage office meals with a single monthly invoice. Already trusted by 200+ Aba businesses — from startups to enterprises." },
                { i:"⏰", ic:"fiw-t", n:"Schedule Future Deliveries", d:"Order tonight for tomorrow's breakfast meeting. Schedule deliveries up to 7 days in advance — never scramble for last-minute food at the worst possible time ever again." },
              ].map(f => (
                <div key={f.n} className="feat-item">
                  <div className={`feat-icon-wrap ${f.ic}`}>{f.i}</div>
                  <div>
                    <span className="feat-arrow">→</span>
                    <div className="feat-name">{f.n}</div>
                  </div>
                  <div className="feat-desc">{f.d}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="">
            <div className="feat-big-card">
              <div className="feat-big-title">Marice Pro — For Power Users</div>
              <div className="feat-big-desc">Upgrade to Marice Pro for unlimited free delivery on every order, priority support with under 5-minute response times, early access to newly onboarded restaurants, and exclusive weekly deals you simply won't find anywhere else in Nigeria.</div>
              <div className="feat-mini-cards">
                {[
                  { i:"🚀", l:"Free Delivery", v:"Every single order" },
                  { i:"🎯", l:"Priority Support", v:"< 5 min response" },
                  { i:"🏆", l:"VIP Rewards", v:"2× points always" },
                  { i:"🔔", l:"First Access", v:"New restaurants first" },
                ].map(m => (
                  <div key={m.l} className="feat-mini">
                    <div className="feat-mini-icon">{m.i}</div>
                    <div className="feat-mini-label">{m.l}</div>
                    <div className="feat-mini-val">{m.v}</div>
                  </div>
                ))}
              </div>
              <button className="nav-cta" style={{marginTop:28,width:"100%",padding:"14px",fontSize:"0.88rem"}} onClick={() => nav("contact")}>
                Get Pro Access →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="test-section">
        <div className="sec-label fade-up">What People Say</div>
        <h2 className="sec-title fade-up">Loved by thousands<br/>across Aba</h2>
        <p className="sec-desc fade-up">Don't take our word for it. Here's what real Marice customers — and restaurant partners — say about their experience with us day in, day out.</p>
        <div className="test-grid fade-up">
          {TESTS.map((t,i) => (
            <div key={t.name} className={`test-card${i===0?" featured":""}`}>
              <div className="test-stars">{"★".repeat(t.stars)}</div>
              <div className="test-quote">"</div>
              <div className="test-text">{t.text}</div>
              <div className="test-author">
                <div className="test-avatar" style={{background:t.bg}}>{t.init}</div>
                <div><div className="test-name">{t.name}</div><div className="test-role">{t.role}</div></div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* APP DOWNLOAD */}
      <section className="app-section">
        <div className="app-grid">
          <div className="app-phones fade-up">
            {[
              [
                { type:"s", label:"Good afternoon, Adaeze 👋", sub:"What are you having today?" },
                { type:"c", e:"🍛", t:"Fried Rice & Chicken", s:"From Mama Cass · 22 mins", tag:"Popular", tc:"ats-o" },
                { type:"c", e:"🍔", t:"Signature Beef Burger", s:"The Grill House · 18 mins", tag:"20% OFF", tc:"ats-y" },
                { type:"c", e:"🧁", t:"Chocolate Lava Cake", s:"Cakes & Cream · 30 mins", tag:"New", tc:"ats-t" },
              ],
              [
                { type:"s", label:"Order Tracking 📍", sub:"Your rider is 4 mins away!" },
                { type:"c", e:"🏍️", t:"Rider: Chidi A.", s:"License: LAG 4427 KA", tag:"Live GPS", tc:"ats-t" },
                { type:"c", e:"⭐", t:"Rate your last order", s:"How was your Fried Rice?", tag:"Earn 50pts", tc:"ats-o" },
                { type:"c", e:"🎁", t:"You have 320 points!", s:"Redeem for free delivery", tag:"Rewards", tc:"ats-y" },
              ]
            ].map((phone, pi) => (
              <div key={pi} className="app-phone">
                {phone.map((item, ii) => item.type === "s" ? (
                  <div key={ii} className="app-screen-top">
                    <div className="app-screen-title">{item.label}</div>
                    <div className="app-screen-sub">{item.sub}</div>
                  </div>
                ) : (
                  <div key={ii} className="app-card-sm">
                    <div style={{fontSize:"1.2rem",marginBottom:3}}>{item.e}</div>
                    <div className="app-card-sm-title">{item.t}</div>
                    <div className="app-card-sm-sub">{item.s}</div>
                    <span className={`app-tag-sm ${item.tc}`}>{item.tag}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
          <div className="app-content fade-up">
            <div className="sec-label" style={{color:O}}>Download the App</div>
            <h2>The full Marice<br/>experience lives<br/>in your pocket</h2>
            <p>Everything is faster, smoother, and more personal in the app. Track orders live, build your favourites list, manage your rewards, and never miss a deal — all from one beautifully designed interface.</p>
            <div className="app-perks">
              {[
                { i:"🔔", t:"<strong>Smart notifications</strong> — know the second your food is picked up" },
                { i:"📍", t:"<strong>Live GPS tracking</strong> — watch your rider on the map in real time" },
                { i:"🎁", t:"<strong>Exclusive app deals</strong> — discounts you won't find anywhere on the web" },
                { i:"💬", t:"<strong>In-app support chat</strong> — talk to a real human in under 60 seconds" },
              ].map((p, i) => (
                <div key={i} className="app-perk">
                  <div className="app-perk-icon">{p.i}</div>
                  <div className="app-perk-text" dangerouslySetInnerHTML={{__html:p.t}}/>
                </div>
              ))}
            </div>
            <StoreButtons />
          </div>
        </div>
      </section>

      {/* PARTNERS */}
      <section className="partners-section">
        <div className="sec-label fade-up">Our Restaurant Partners</div>
        <h2 className="sec-title fade-up">Partnered with the best<br/>restaurants in Aba</h2>
        <p className="sec-desc fade-up" style={{marginBottom:0}}>We've carefully curated a network of 500+ quality restaurants who share our commitment to great food, consistent quality, and fast delivery. Every partner is vetted.</p>
        <div className="partners-grid fade-up">
          {PARTNERS.map(p => (
            <div key={p.n} className="partner-card">
              <div className="partner-emoji">{p.e}</div>
              <div className="partner-name">{p.n}</div>
              <div className="partner-type">{p.t}</div>
            </div>
          ))}
        </div>
        <div style={{textAlign:"center",marginTop:48}} className="">
          <p style={{color:GR,marginBottom:20,fontSize:"0.9rem"}}>Want to join our restaurant network and grow your delivery revenue?</p>
          <button className="nav-cta" style={{padding:"14px 32px",fontSize:"0.88rem"}} onClick={() => nav("contact")}>Become a Partner →</button>
        </div>
      </section>

      <Newsletter />
      <Footer />
    </>
  );

  /* ═══════════════════ ABOUT ═══════════════════ */
  const AboutPage = () => (
    <>
      <section className="about-hero">
        <div className="about-hero-grid">
          <div>
            <div className="badge fade-up visible" style={{marginBottom:24}}>
              <span className="badge-dot"/><span className="badge-text">Our Story</span>
            </div>
            <h1 className="visible">
              We didn't just build an app.<br/>
              We built <span style={{color:O}}>a promise.</span>
            </h1>
            <p className="visible" style={{marginTop:24}}>
              Marice was born in Aba in 2022 out of one very frustrating experience — ordering food online and waiting 90 minutes for cold jollof rice. We knew Nigeria deserved better. So we built it ourselves.
            </p>
            <p className="visible" style={{marginTop:14,color:"rgba(255,255,255,0.45)",fontSize:"0.95rem",lineHeight:1.75,fontWeight:300}}>
              Today, we're the most reliable food delivery platform in Aba — thousands of satisfied customers, hundreds of restaurant partners, and a rider network that treats every single delivery like it matters. Because it does.
            </p>
          </div>
          <div className="ah-cards fade-up visible">
            {[
              { i:"🏙️", t:"Born in Aba", d:"Founded in 2022 by a team tired of unreliable delivery. We know Nigeria because we live and eat here just like you." },
              { i:"🤝", t:"Built With Partners", d:"500+ restaurants chose Marice not just for our technology, but for our genuine commitment to growing their business alongside ours." },
              { i:"🚀", t:"Growing Every Day", d:"From our first 50 orders to 10,000+ monthly deliveries — every single number represents a real person who trusted us with their meal." },
            ].map(c => (
              <div key={c.t} className="ah-card">
                <div className="ah-card-icon">{c.i}</div>
                <div className="ah-card-title">{c.t}</div>
                <div className="ah-card-desc">{c.d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="numbers-band fade-up">
        <div className="numbers-inner">
          {[["10,000+","Monthly Orders"],["500+","Partner Restaurants"],["200+","Active Riders"],["4.9 ★","Average App Rating"]].map(([n,l]) => (
            <div key={l} className="num-item"><div className="num-val">{n}</div><div className="num-label">{l}</div></div>
          ))}
        </div>
      </div>

      <section className="story-section">
        <div className="story-grid">
          <div className="story-content">
            <div className="sec-label fade-up">The Full Story</div>
            <h2 className="">From a frustrating delivery to a platform that changes lives</h2>
            <p className="">Our founder, Olu Adeyemi, had spent years working in logistics technology across West Africa. He understood the supply chain intimately — but nothing prepared him for ordering jollof rice for his family and having it arrive cold, wrong, and 90 minutes late.</p>
            <p className="">"I sat there looking at that sad excuse for a delivery and thought — I know how to fix this. I've been fixing logistics problems for years. Why hasn't anyone fixed this one?" That night, Marice was born as an idea on a notepad.</p>
            <p className="">Within six months, Olu had assembled a team of engineers, operations veterans, and food lovers. They spent three months embedded in Aba restaurants — learning the rhythms of a real kitchen, understanding where delivery experiences break down, and designing systems that actually work in Nigerian traffic conditions.</p>
            <p className="">The result was Marice: not built by Silicon Valley tech executives who've never navigated Third Mainland Bridge — but by Nigerians who eat the food, know every street, and deeply understand the culture they're building for.</p>
            <p className="">Today our mission remains the same as day one: make getting great food in Nigeria feel effortless, dignified, and completely reliable — every single time.</p>
          </div>
          <div className="">
            <div className="sec-label" style={{marginBottom:28}}>Our Journey</div>
            <div className="timeline">
              {[
                { y:"2022 — Q1", t:"The Idea is Born", d:"Olu spends a weekend prototyping the Marice concept. Core insight: reliability matters more than speed — and Nigeria has neither." },
                { y:"2022 — Q3", t:"First 10 Restaurant Partners", d:"After 3 months of kitchen research, Marice launches quietly with 10 handpicked Aba restaurants and a founding team of 8 riders." },
                { y:"2022 — Q4", t:"1,000 Monthly Orders", d:"Word of mouth drives explosive early growth. Marice hits 1,000 monthly orders without a single naira spent on advertising." },
                { y:"2023 — Q2", t:"App Launch & Seed Funding", d:"The Marice iOS and Android apps launch to 5-star reviews. Seed funding supports expansion across all of Aba and hiring 50+ riders." },
                { y:"2023 — Q4", t:"100+ Restaurant Partners", d:"The restaurant network surpasses 100 active partners. Average delivery time drops to 27 minutes — our proudest operational milestone." },
                { y:"2024 — Present", t:"500+ Partners, 10,000+ Orders/Month", d:"Marice becomes Aba's most trusted food app, with corporate accounts, loyalty rewards, and an aggressive national expansion roadmap." },
              ].map(t => (
                <div key={t.y} className="tl-item">
                  <div className="tl-dot"/>
                  <div className="tl-year">{t.y}</div>
                  <div className="tl-title">{t.t}</div>
                  <div className="tl-desc">{t.d}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="values-section">
        <div className="sec-label fade-up">What We Stand For</div>
        <h2 className="sec-title fade-up">Our values aren't on a<br/>poster — they're in our code</h2>
        <p className="sec-desc fade-up">Every engineering decision, every rider policy, and every restaurant partnership runs through a simple filter: does this align with who we said we'd be?</p>
        <div className="values-grid fade-up">
          {VALUES.map(v => (
            <div key={v.n} className={`val-card ${v.bc}`}>
              <div className="val-icon">{v.i}</div>
              <div className="val-name">{v.n}</div>
              <div className="val-desc">{v.d}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="team-section">
        <div className="sec-label fade-up">The People Behind Marice</div>
        <h2 className="sec-title fade-up">Meet the team</h2>
        <p className="sec-desc fade-up">We're a small, focused team of builders, operators, and genuine food lovers. Every person here owns a real piece of the mission and shows up for it every single day.</p>
        <div className="team-grid fade-up">
          {TEAM.map(m => (
            <div key={m.n} className="team-card">
              <div className="team-av" style={{background:m.bg}}>{m.i}</div>
              <div className="team-name">{m.n}</div>
              <div className="team-role">{m.r}</div>
              <div className="team-bio">{m.b}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="faq-section">
        <div className="sec-label fade-up">Common Questions</div>
        <h2 className="sec-title fade-up">Everything you<br/>want to know</h2>
        <div className="faq-grid fade-up">
          <div className="faq-list">
            {FAQS.map(f => <FaqItem key={f.q} q={f.q} a={f.a}/>)}
          </div>
          <div className="faq-promo">
            <div className="faq-promo-title">Still have questions?</div>
            <div className="faq-promo-desc">Our support team is available 7 days a week, from 8am to 10pm. We respond in minutes, not hours. Whether you're a customer, restaurant partner, or aspiring rider — we're always here.</div>
            <button className="nav-cta" style={{width:"100%",padding:"14px",borderRadius:10,marginBottom:12}} onClick={() => nav("contact")}>Contact Support →</button>
            <StoreButtons style={{flexDirection:"column"}}/>
          </div>
        </div>
      </section>

      <Newsletter />
      <Footer />
    </>
  );

  /* ═══════════════════ CONTACT ═══════════════════ */
  const ContactPage = () => (
    <>
      <section className="contact-hero">
        <div className="contact-hero-grid">
          <div>
            <div className="badge fade-up visible" style={{marginBottom:24}}>
              <span className="badge-dot"/><span className="badge-text">Let's Talk</span>
            </div>
            <h1 className="visible">
              We're real people.<br/>
              <span style={{color:O}}>Say hello.</span>
            </h1>
            <p className="visible" style={{marginTop:20}}>
              Whether you're a hungry customer, a restaurant owner looking to grow, an aspiring delivery rider, or a corporate partner — our team is ready, human, and eager to help. No bots. No hold music. Just people who genuinely care about food and service.
            </p>
          </div>
          <div className="visible">
            <div style={{fontFamily:"Syne",fontWeight:700,fontSize:"0.82rem",color:GR,marginBottom:16,letterSpacing:"0.05em"}}>What can we help you with?</div>
            <div className="contact-quick-cards">
              {[
                { i:"🍽️", t:"Customer Support", d:"Order issues, wrong items, refunds, account help — we respond within the hour, guaranteed.", c:"blo" },
                { i:"🏪", t:"Restaurant Partners", d:"Ready to triple your delivery revenue? Let's talk numbers, onboarding, and our platform fees.", c:"blt" },
                { i:"🏍️", t:"Become a Rider", d:"Earn great income delivering on your own schedule. Apply in 5 minutes and start within a week.", c:"bly" },
                { i:"💼", t:"Corporate Accounts", d:"Manage meals for your entire team with one clean invoice monthly. Trusted by 200+ Aba companies.", c:"blp" },
              ].map(c => (
                <div key={c.t} className={`cqc ${c.c}`}>
                  <div className="cqc-icon">{c.i}</div>
                  <div className="cqc-title">{c.t}</div>
                  <div className="cqc-desc">{c.d}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="contact-main">
        <div className="contact-main-grid">
          <div className="info-card fade-up">
            <div className="info-card-title">Contact Information</div>
            <div className="info-card-sub">Multiple ways to reach us. We're always listening.</div>
            {[
              { i:"📍", l:"Headquarters", v:"14 Adeola Odeku Street\nVictoria Island, Aba" },
              { i:"📞", l:"Customer Support Line", v:"+234 700 MARICE\n(+234 700 627 423)" },
              { i:"📧", l:"General Enquiries", v:"hello@marice.ng" },
              { i:"🤝", l:"Restaurant Partnerships", v:"partners@marice.ng" },
              { i:"🏍️", l:"Rider Applications", v:"riders@marice.ng" },
            ].map(d => (
              <div key={d.l} className="info-detail">
                <div className="info-detail-icon">{d.i}</div>
                <div>
                  <div className="info-detail-label">{d.l}</div>
                  <div className="info-detail-val" style={{whiteSpace:"pre-line"}}>{d.v}</div>
                </div>
              </div>
            ))}
            <div className="info-hours">
              <div className="info-hours-title">Support Hours</div>
              {[["Monday – Friday","8:00 AM – 10:00 PM"],["Saturday","9:00 AM – 9:00 PM"],["Sunday","10:00 AM – 7:00 PM"]].map(([d,t]) => (
                <div key={d} className="info-hr-row"><span className="ihr-day">{d}</span><span className="ihr-time">{t}</span></div>
              ))}
            </div>
            <div className="info-social">
              {["📘","🐦","📷","💼","🎵"].map((s,i) => <div key={i} className="isoc">{s}</div>)}
            </div>
          </div>

          <div className="">
            {submitted ? (
              <div style={{background:"#fff",borderRadius:24,padding:60,textAlign:"center",boxShadow:"0 8px 40px rgba(0,0,0,0.06)"}}>
                <div style={{fontSize:"3rem",marginBottom:16}}>✅</div>
                <div style={{fontFamily:"Syne",fontWeight:800,fontSize:"1.6rem",marginBottom:12}}>Message received!</div>
                <p style={{color:GR,lineHeight:1.75,maxWidth:340,margin:"0 auto 28px"}}>Thank you for reaching out. A real member of our team — not a bot — will get back to you within a few hours.</p>
                <StoreButtons />
                <button className="nav-cta" style={{marginTop:12}} onClick={() => setSubmitted(false)}>Send Another Message</button>
              </div>
            ) : (
              <div className="form-wrap">
                <div className="form-title">Send us a message</div>
                <div className="form-sub">Fill in the details below and we'll get back to you within a few hours. The more detail you share, the faster and better we can help.</div>
                <form onSubmit={e => { e.preventDefault(); setSubmitted(true); }}>
                  <div className="form-row">
                    <div className="fg"><label className="fl">First Name *</label><input className="fi" type="text" placeholder="e.g. Adaeze" required/></div>
                    <div className="fg"><label className="fl">Last Name *</label><input className="fi" type="text" placeholder="e.g. Okafor" required/></div>
                  </div>
                  <div className="fg"><label className="fl">Email Address *</label><input className="fi" type="email" placeholder="you@example.com" required/></div>
                  <div className="fg"><label className="fl">Phone Number</label><input className="fi" type="tel" placeholder="+234 800 000 0000"/></div>
                  <div className="fg">
                    <label className="fl">I am reaching out as a... *</label>
                    <select className="fsel" required>
                      <option value="">Select one</option>
                      <option>Customer — I need support with an order</option>
                      <option>Restaurant Owner — I want to partner with Marice</option>
                      <option>Aspiring Delivery Rider</option>
                      <option>Corporate / Business Account</option>
                      <option>Investor or Media</option>
                      <option>Something else</option>
                    </select>
                  </div>
                  <div className="fg"><label className="fl">Subject *</label><input className="fi" type="text" placeholder="What's this about?" required/></div>
                  <div className="fg">
                    <label className="fl">Your Message *</label>
                    <textarea className="fta" placeholder="Tell us as much as you'd like. Order numbers, restaurant names, specific issues — the more detail you share, the faster we can help you." required/>
                  </div>
                  <button type="submit" className="sub-btn">Send Message →</button>
                </form>
              </div>
            )}
          </div>
        </div>
      </section>

      <section style={{padding:"0 60px 80px",background:"#fff"}}>
        <div className="" style={{borderRadius:20,overflow:"hidden",height:280,background:`linear-gradient(135deg,${T}15,${O}10)`,display:"flex",alignItems:"center",justifyContent:"center",border:`1.5px solid rgba(26,92,90,0.1)`}}>
          <div style={{textAlign:"center"}}>
            <div style={{fontSize:"3rem",marginBottom:12}}>📍</div>
            <div style={{fontFamily:"Syne",fontWeight:800,fontSize:"1.2rem",marginBottom:8}}>Marice HQ — Victoria Island, Aba</div>
            <div style={{fontSize:"0.88rem",color:GR,marginBottom:16}}>14 Adeola Odeku Street, Victoria Island, Aba, Nigeria</div>
            <div style={{display:"flex",gap:8,justifyContent:"center",flexWrap:"wrap"}}>
              {["Mon–Fri: 8am–10pm","Sat: 9am–9pm","Sun: 10am–7pm"].map(h => (
                <span key={h} style={{background:`${O}12`,color:O,padding:"4px 12px",borderRadius:100,fontSize:"0.78rem",fontWeight:600}}>{h}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Newsletter />
      <Footer />
    </>
  );

  return (
    <>
      <style>{css}</style>
      <nav className={`nav${scrolled?" scrolled":""}`}>
        <Logo onClick={() => nav("home")} />
        <ul className="nav-links">
          {[["home","Home"],["about","About Us"],["contact","Contact Us"]].map(([p,l]) => (
            <li key={p}><a className={page===p?"active":""} onClick={() => nav(p)}>{l}</a></li>
          ))}
        </ul>
        <button className="nav-cta" onClick={() => nav("contact")}>Order Now</button>
      </nav>
      <div key={page} className="page">
        {page==="home" && <HomePage />}
        {page==="about" && <AboutPage />}
        {page==="contact" && <ContactPage />}
      </div>
    </>
  );
}