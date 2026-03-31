# Arts Vault - Product Requirements Document (PRD)
## Sierra Leone's Global Art Marketplace

**Version:** 1.0  
**Date:** March 30, 2026  
**Status:** Pre-Development  
**Timeline:** 2-day rapid deployment

---

## Executive Summary

### Vision
Arts Vault will be Sierra Leone's premier online art marketplace, connecting local artists with global collectors through a seamless e-commerce platform featuring both direct sales and auction functionality.

### Mission
Democratize access to Sierra Leonean art by providing artists with a global storefront while offering collectors worldwide authentic, high-quality African art with trusted delivery.

### Value Proposition
- **For Artists:** Zero upfront costs, global reach, fair 5-10% commission, professional platform
- **For Buyers:** Authentic Sierra Leonean art, secure transactions, international shipping, auction excitement
- **For Sierra Leone:** Cultural preservation, artist economic empowerment, global brand visibility

---

## Market Opportunity

### Target Market
1. **Primary:** International art collectors and African diaspora (60% of revenue)
2. **Secondary:** Sierra Leone domestic buyers (25% of revenue)
3. **Tertiary:** West African regional market (15% of revenue)

### Market Size
- Global online art market: $13.3B (2025)
- African art segment growing 15-20% annually
- Sierra Leone has 2,000+ active artists (estimated)
- Target: 200+ artists onboarded in first 6 months

### Competitive Landscape
- **International:** Saatchi Art, Artsy (high barriers, Western-focused)
- **African:** Artsplit (Nigeria), Art Twenty One (Nigeria)
- **Differentiation:** First Sierra Leone-focused platform, lower commission, auction functionality

---

## User Personas

### Persona 1: "Aminata" - Emerging Artist
- **Age:** 28, Freetown-based painter
- **Goal:** Reach international buyers, earn sustainable income
- **Pain Points:** No gallery representation, limited local market, shipping complexity
- **Needs:** Easy listing, professional presentation, payment security

### Persona 2: "James" - Diaspora Collector
- **Age:** 45, Sierra Leonean living in UK/US
- **Goal:** Connect with home culture, support local artists
- **Pain Points:** Can't access art from abroad, trust concerns
- **Needs:** Authenticity guarantee, secure shipping, USD pricing

### Persona 3: "Sophie" - International Art Enthusiast
- **Age:** 35, European/American collector
- **Goal:** Discover unique African art, ethical purchasing
- **Pain Points:** Finding authentic pieces, shipping logistics
- **Needs:** Artist stories, provenance, easy checkout

---

## Core Features & Requirements

### Phase 1: MVP (2-Day Build)

#### 1. Artist Registration & Onboarding
**Requirements:**
- Self-service registration form
- Artist profile creation (bio, photo, portfolio)
- Identity verification (phone number, email)
- Bank/mobile money account setup for payouts
- Terms acceptance (5-10% commission structure)

**Fields:**
- Full name, artist name, contact info
- Location, art medium/style
- Social media links
- Payment details (bank/mobile money)
- Portfolio upload (5-10 images)

#### 2. Artwork Listing Management
**Requirements:**
- Multi-image upload (min 3, max 10 per artwork)
- Artwork details form:
  - Title, description (500 char max)
  - Medium, dimensions (cm/inches)
  - Year created
  - Price (USD - primary, SLL equivalent shown)
  - Category/tags
  - Availability status
- Listing type selector: "Buy Now" or "Auction"
- Draft/publish workflow
- Edit/delete capabilities

**Categories:**
- Paintings & Drawings
- Sculpture & Carvings
- Photography
- Textiles & Fabrics (Gara, Tie-Dye)
- Digital Art & Prints
- Mixed Media & Installations

#### 3. Marketplace Browse & Search
**Requirements:**
- Grid view of artworks (responsive: 4 cols desktop, 2 mobile)
- Filter by:
  - Category
  - Price range
  - Artist
  - Medium
  - Size
  - Availability (Buy Now / Auction)
- Sort by: Featured, Price (low/high), Newest, Ending Soon (auctions)
- Search bar (title, artist name, keywords)
- Artist profile pages with portfolio

#### 4. Auction System
**Requirements:**
- Timed auctions (7-day default, customizable 3-30 days)
- Reserve price option (hidden from bidders)
- Automatic bid increments:
  - $0-$100: $5 increments
  - $100-$500: $25 increments
  - $500-$2000: $50 increments
  - $2000+: $100 increments
- Countdown timer (hours:minutes:seconds)
- Auto-extend: +10 minutes if bid placed in final 5 minutes
- Buy Now option during auction (premium price)
- Bid history display (bidder anonymity: "Bidder123")
- Email notifications:
  - Outbid alert
  - Auction ending (24hr, 1hr warnings)
  - Win/loss notification
- Auction close handling:
  - Winner invoiced automatically
  - Payment deadline: 48 hours
  - Non-payment: offer to 2nd highest bidder

**Auction Status Workflow:**
1. Active → Accepting bids
2. Ending Soon → Final 24 hours
3. Ended - Winner Notified → Awaiting payment
4. Sold → Payment received
5. Reserve Not Met → Artwork relisted or returned to artist

#### 5. Shopping Cart & Checkout
**Requirements:**
- Add to cart (Buy Now items only)
- Cart persistence (7 days)
- Quantity: 1 per unique artwork
- Checkout flow:
  1. Shipping address form
  2. Shipping method selection (see section 6)
  3. Payment method selection
  4. Order review
  5. Confirmation
- Guest checkout (email required)
- Registered user checkout (saved addresses)

#### 6. Shipping & Logistics
**Requirements:**
- Platform partners with shipping providers:
  - **Domestic (Sierra Leone):** Local courier partnerships
  - **West Africa:** DHL, FedEx regional
  - **International:** DHL Express, FedEx International
- Shipping calculation:
  - Artists input dimensions & weight per artwork
  - Real-time rate calculation at checkout (API integration)
  - Flat-rate option for standard sizes
- Shipping zones:
  - Zone 1: Sierra Leone (3-5 days)
  - Zone 2: West Africa (7-10 days)
  - Zone 3: Europe/North America (10-15 days)
  - Zone 4: Rest of World (15-21 days)
- Tracking provided for all shipments
- Insurance option (buyer selects at checkout)
- Packaging handled by artists (guidelines provided)

**Shipping Cost Structure:**
- Domestic: $5-15
- Regional: $25-50
- International small (<2kg): $50-100
- International large (>2kg): $100-250+

#### 7. Payment Processing
**Requirements:**
- Multi-payment gateway integration:
  - **International:** Stripe (cards, Apple/Google Pay)
  - **Sierra Leone:** Flutterwave (mobile money integration)
  - **Backup:** PayPal
- Supported methods:
  - Visa/Mastercard/Amex
  - Orange Money, Afrimoney (via Flutterwave)
  - Bank transfer (manual verification)
  - Cash on delivery (Freetown only, <$200)
- Payment hold escrow:
  - Funds held until shipment confirmed
  - Artist payout: 3-5 days post-delivery
  - Dispute resolution: 14-day hold
- Commission deduction automatic (5-10%)
- Currency handling:
  - Display: USD primary
  - Conversion: Real-time SLL equivalent shown
  - Settlement: USD for international, SLL for domestic

**Payout Schedule:**
- Artists: Weekly batch payouts (Fridays)
- Minimum payout: $50 (to minimize fees)
- Methods: Bank transfer, mobile money

#### 8. User Accounts
**Requirements:**
- **Buyer Accounts:**
  - Registration (email/password or social login)
  - Profile: shipping addresses, payment methods
  - Order history
  - Watchlist (favorite artworks/artists)
  - Bid history (for auctions)
- **Artist Accounts:**
  - Dashboard: sales analytics, active listings
  - Earnings summary
  - Payout history
  - Messaging (buyer inquiries)
  - Performance metrics (views, favorites)

#### 9. Trust & Safety
**Based on priorities provided:**

**Artist Verification:**
- Phone number verification (SMS OTP)
- Email verification
- Portfolio review (manual, 24-48hr approval)
- Optional: ID upload for verified badge
- Tier system:
  - New Artist (0-5 sales)
  - Established (5-20 sales)
  - Vault Certified (20+ sales, 4.5+ rating)

**Fraud Prevention:**
- Secure payment processing (PCI-DSS compliant)
- Escrow system (hold funds until delivery)
- Chargeback protection (artist insured)
- Suspicious activity flagging
- IP logging, device fingerprinting

**Artwork Authenticity:**
- Artist attestation (signed digital certificate)
- Photo requirements (multiple angles, signature close-up)
- Certificate of Authenticity (auto-generated PDF)
- Provenance documentation option
- Return policy (authenticity disputes only)

**Quality Standards:**
- Image quality requirements (min 1200px width)
- Description completeness check
- Pricing guidelines (floor: $20)
- Prohibited content: copies, offensive material
- Community reporting system

#### 10. Admin Panel
**Requirements:**
- Dashboard: key metrics (sales, active listings, users)
- User management (artist/buyer accounts)
- Artwork moderation (approve/reject/flag)
- Auction monitoring (intervene if needed)
- Order management (track, resolve disputes)
- Payout processing
- Shipping partner configuration
- Commission rate settings
- Content management (homepage banners, featured artists)
- Analytics: conversion rates, top artists, category performance

---

## Technical Architecture (2-Day Build)

### Technology Stack Recommendation

**Frontend:**
- HTML5, CSS3, vanilla JavaScript (no framework overhead)
- Responsive design (mobile-first)
- Image optimization (lazy loading, WebP)

**Backend:**
- Node.js + Express OR Python + Flask (quick setup)
- SQLite (MVP) → PostgreSQL (scale later)
- RESTful API architecture

**Database Schema (Core Tables):**
1. **users** (id, email, password_hash, role, created_at)
2. **artists** (user_id, name, bio, location, payment_info, verification_status)
3. **artworks** (id, artist_id, title, description, price, medium, dimensions, images[], status, listing_type)
4. **auctions** (artwork_id, start_time, end_time, reserve_price, buy_now_price, current_bid, winner_id, status)
5. **bids** (auction_id, bidder_id, amount, timestamp)
6. **orders** (id, buyer_id, artwork_id, total, shipping_address, status, tracking_number)
7. **transactions** (order_id, amount, payment_method, status, commission_amount)

**Third-Party Integrations:**
- **Payments:** Stripe API, Flutterwave API
- **Shipping:** DHL/FedEx API (or ShipEngine aggregator)
- **Email:** SendGrid or Mailgun
- **SMS:** Twilio (verification)
- **Storage:** AWS S3 or Cloudinary (images)
- **Analytics:** Google Analytics 4

**Hosting:**
- **Option 1:** Vercel (frontend) + Railway/Render (backend)
- **Option 2:** DigitalOcean Droplet (all-in-one)
- **Option 3:** AWS Lightsail (cost-effective)

**Security:**
- HTTPS/SSL certificate (Let's Encrypt)
- Input validation, SQL injection prevention
- Password hashing (bcrypt)
- CSRF tokens
- Rate limiting (prevent bot attacks)

---

## User Flows

### Artist Flow: Listing an Artwork
1. Register → Verify email/phone
2. Complete profile → Upload portfolio
3. Wait for approval (24-48hr)
4. Dashboard → "Add New Artwork"
5. Upload images → Fill details
6. Select listing type (Buy Now / Auction)
7. If auction: Set duration, reserve price, buy-now option
8. Preview → Publish
9. Artwork goes live → Share on social media

### Buyer Flow: Purchasing Artwork (Buy Now)
1. Browse marketplace → Find artwork
2. View details → Add to cart
3. Checkout → Enter shipping address
4. Select shipping method → See cost
5. Choose payment method → Complete payment
6. Confirmation email → Order tracking
7. Receive artwork → Rate transaction

### Buyer Flow: Bidding on Auction
1. Browse auctions → Find item
2. View auction details → Current bid, time left
3. Place bid (must exceed current + increment)
4. Receive outbid notification (if applicable)
5. Auction ends → Win notification
6. Invoice email → Complete payment (48hr deadline)
7. Shipping arranged → Receive artwork

---

## Business Model

### Revenue Streams
1. **Commission:** 5-10% on all sales (Buy Now + Auctions)
   - Sliding scale: 10% on sales <$500, 7.5% on $500-$2000, 5% on $2000+
   - Calculated automatically, deducted before artist payout
2. **Premium Placements:** Featured artist slots ($50/month)
3. **Future:** Verified badge ($25/year), promoted listings

### Cost Structure
- Platform development: One-time (2 days rapid build)
- Hosting: $20-50/month (initial)
- Payment processing: 2.9% + $0.30 (Stripe), 3.5% (Flutterwave)
- Shipping API: Volume-based discounts negotiated
- Customer support: Initial self-service, scale to 1 FTE at 500+ orders/month
- Marketing: $500/month (social media, influencers)

### Unit Economics (Example)
- Artwork sale: $500
- Platform commission (7.5%): $37.50
- Payment processing fee (3%): $15
- Net platform revenue: $22.50
- Artist receives: $485 - shipping costs

**Break-even:** ~200 sales/month at $400 avg order value

---

## Go-to-Market Strategy

### Pre-Launch (Week -2 to 0)
- Recruit 20-30 founding artists (personal outreach)
- Seed marketplace with 100-150 artworks
- Build email waitlist (buyers)
- Social media setup (Instagram, Facebook, Twitter)
- Press kit preparation

### Launch Week (Week 1)
- Soft launch to email list
- Influencer partnerships (Sierra Leone culture accounts)
- PR push: Local media (Sierra Leone Telegraph, Awoko), diaspora outlets
- Launch promotion: Free shipping on first 50 orders

### Growth Phase (Month 1-3)
- Artist acquisition: 50+ new artists/month
- Content marketing: Artist spotlights, behind-the-scenes
- Partnerships: Tourism boards, cultural organizations
- Paid ads: Facebook/Instagram (target diaspora)
- SEO optimization: "Sierra Leone art," "African art online"

### Scale (Month 4-6)
- International PR: African art publications, design blogs
- Affiliate program (bloggers earn 5% commission)
- Pop-up events (Freetown, London, NYC diaspora hubs)
- Mobile app development
- Expand to neighboring countries (Guinea, Liberia artists)

---

## Success Metrics & KPIs

### North Star Metric
**Gross Merchandise Value (GMV):** Total sales through platform

### Key Metrics (6-Month Targets)
- **Artists:** 200+ registered, 150+ active (listed ≥1 artwork)
- **Artworks:** 800+ live listings
- **Buyers:** 500+ registered, 300+ purchasers
- **Sales:** $100,000 GMV
- **Conversion:** 3% browse → purchase
- **Repeat buyers:** 20%
- **Avg order value:** $350
- **Auction participation:** 40% of auctions receive ≥3 bids

### Operational Metrics
- Time to artist approval: <48 hours
- Payment success rate: >95%
- Delivery success rate: >98%
- Customer support response: <24 hours
- Artist payout time: 5 days post-delivery

### Financial Metrics
- Revenue: $7,500/month (at 7.5% commission on $100K GMV)
- Customer acquisition cost: <$20
- Lifetime value: $150+ (3+ purchases)
- Gross margin: 70%+ (after payment fees)

---

## Risk Assessment & Mitigation

### Risk 1: Payment Processing in Sierra Leone
- **Mitigation:** Multi-gateway approach, cash-on-delivery backup, partner with local banks

### Risk 2: Shipping Reliability
- **Mitigation:** Partner with established carriers, insurance options, track all shipments, clear communication

### Risk 3: Artist Quality Control
- **Mitigation:** Portfolio review process, tiered verification, buyer ratings, community reporting

### Risk 4: Fraud/Chargebacks
- **Mitigation:** Escrow system, seller protection policies, documentation requirements, dispute resolution

### Risk 5: Market Adoption
- **Mitigation:** Founding artist cohort, diaspora targeting, cultural storytelling, competitive pricing

---

## Roadmap

### Phase 1: MVP Launch (2 Days - THIS BUILD)
- ✅ Artist registration & profiles
- ✅ Artwork listing (Buy Now + Auction)
- ✅ Browse/search marketplace
- ✅ Auction bidding system
- ✅ Shopping cart & checkout
- ✅ Payment integration (Stripe/Flutterwave)
- ✅ Shipping calculation
- ✅ Basic admin panel
- ✅ Email notifications

### Phase 2: Optimization (Week 2-4)
- User testing & bug fixes
- Performance optimization
- SEO implementation
- Analytics integration
- Artist onboarding flow refinement
- Customer support system (help desk)

### Phase 3: Feature Expansion (Month 2-3)
- Artist messaging system
- Advanced search filters
- Saved searches/alerts
- Gift cards
- Artwork recommendations
- Mobile optimization improvements
- Live auction events (scheduled)

### Phase 4: Mobile App (Month 4-6)
- iOS/Android native apps
- Push notifications
- In-app bidding
- Image recognition (find similar art)
- Offline browsing

### Phase 5: Ecosystem Growth (Month 7-12)
- Artist tools: inventory management, analytics
- Buyer tools: collection management, investment tracking
- Partnerships: galleries, museums, tourism
- Regional expansion (West Africa)
- Artist grants/residency programs
- Educational content (art history, collecting guides)

---

## Technical Specifications for 2-Day Build

### Must-Have Features (Priority 1)
1. Artist registration form
2. Artwork upload (multi-image)
3. Homepage marketplace grid
4. Artwork detail page
5. Buy Now checkout flow
6. Auction creation form
7. Bid placement functionality
8. Auction countdown timer
9. Payment integration (Stripe test mode)
10. Basic admin approval workflow

### Should-Have Features (Priority 2)
11. User authentication (login/logout)
12. Shopping cart
13. Email notifications (order confirmation, auction alerts)
14. Search functionality
15. Category filters
16. Artist profile pages
17. Order tracking page
18. Mobile responsive design

### Nice-to-Have (Priority 3, if time permits)
19. Social sharing buttons
20. Wishlist/favorites
21. Related artworks suggestions
22. Artist dashboard analytics
23. Shipping rate calculator (live API)
24. Payment method: mobile money integration

### Deferred to Post-Launch
- Live chat support
- Advanced analytics
- Multi-language support
- Currency auto-conversion
- Artwork framing options
- Augmented reality preview

---

## Design Guidelines

### Brand Identity
- **Primary Color:** Deep green (#1a472a) - representing Sierra Leone's lush landscape
- **Accent Color:** Gold (#c9a961) - cultural richness, value
- **Typography:** Clean, modern sans-serif (respect for art, not competing with it)
- **Imagery:** High-quality artwork photos, artist portraits, cultural context shots

### UX Principles
1. **Art-First:** Let artwork be the hero, minimal UI chrome
2. **Trust Signals:** Artist verification badges, secure payment icons, shipping guarantees
3. **Clarity:** Clear pricing, transparent fees, shipping costs upfront
4. **Mobile-Optimized:** 60%+ traffic expected from mobile
5. **Speed:** Fast load times critical for image-heavy site

### Key Pages
1. **Homepage:** Featured artworks, active auctions, artist spotlights, how it works
2. **Marketplace:** Grid layout, robust filters, clear status (Buy Now/Auction/Sold)
3. **Artwork Detail:** Large images, artist bio snippet, shipping info, Buy/Bid CTA
4. **Auction Page:** Countdown, bid history, buy-now option, auto-refresh
5. **Artist Profile:** Portfolio grid, bio, sales stats, follow button
6. **Checkout:** Single-page or multi-step, progress indicator, trust badges

---

## Legal & Compliance

### Terms of Service (Required)
- Artist commission structure (5-10%)
- Payment terms (escrow, payout schedule)
- Shipping responsibilities
- Dispute resolution process
- Intellectual property rights (artist retains copyright)
- Prohibited content

### Privacy Policy
- Data collection (emails, addresses, payment info)
- Cookie usage
- Third-party sharing (payment processors, shipping)
- User rights (GDPR compliance for EU buyers)

### Artist Agreement
- Non-exclusive listing rights
- Authenticity attestation
- Shipping compliance
- Tax responsibility (artists as independent contractors)

### Returns & Refunds
- Authenticity guarantee (full refund if proven fake)
- Damage in transit (insurance claims)
- No buyer's remorse returns (final sale, art is subjective)
- Auction wins: binding, no refunds

---

## Support & Documentation

### Artist Resources
- Getting Started Guide (PDF)
- Photography tips (how to photograph artwork)
- Shipping guide (packaging best practices)
- Pricing strategy advice
- SEO tips (optimize listings)

### Buyer Help Center
- How to bid on auctions
- Shipping & delivery FAQ
- Payment methods guide
- Authenticity guarantee explanation
- Returns policy

### Contact Support
- Email: support@artsvault.sl
- Response time: <24 hours
- Escalation for disputes

---

## Appendix: Market Research

### Sierra Leone Art Scene
- Estimated 2,000+ professional/semi-professional artists
- Strong traditions: textiles (gara), wood carving, contemporary painting
- Limited gallery infrastructure in Freetown
- Growing tourism interest post-Ebola/COVID recovery
- Vibrant diaspora (UK, US) seeking cultural connection

### Comparable Platforms
- **Saatchi Art:** 15% commission, high-quality curation
- **Artsy:** Invitation-only artists, auction house partnerships
- **Etsy:** 6.5% + listing fees, less art-focused
- **Artsplit (Nigeria):** Fractional ownership model, tech-forward

### Pricing Benchmarks
- Emerging artist paintings: $50-$500
- Established artist paintings: $500-$5,000
- Sculptures: $200-$3,000
- Photography prints: $50-$800
- Textiles: $30-$300

---

## Next Steps (Immediate Actions)

### Before Development (Day 0)
1. ✅ Finalize commission rate (7.5% recommended)
2. ✅ Register domain: artsvault.sl or artsvault.com
3. ✅ Set up business entity (if needed)
4. ✅ Create test accounts: Stripe, Flutterwave
5. ✅ Draft Terms of Service & Privacy Policy

### During Development (Day 1-2)
1. Build core features (artist reg, listings, auctions, checkout)
2. Design homepage & key pages
3. Integrate payment gateways (test mode)
4. Set up email notifications
5. Test all user flows

### Post-Development (Day 3-7)
1. QA testing (friends/family)
2. Recruit 10-20 founding artists
3. Seed marketplace with 50-100 artworks
4. Soft launch to small group
5. Iterate based on feedback
6. Public launch announcement

---

## Contact & Ownership

**Product Owner:** [Your Name]  
**Target Launch:** 2 days from today  
**Platform:** Arts Vault (artsvault.sl)  
**Location:** Freetown, Sierra Leone (serving global market)

---

## Document Version History
- v1.0 (March 30, 2026): Initial PRD - 2-day rapid deployment spec
- Next review: Post-MVP launch (Week 2)

---

*This PRD is a living document and will be updated based on user feedback, market conditions, and technical constraints.*
