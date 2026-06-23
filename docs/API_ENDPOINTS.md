# E-Commerce API — Endpoint Build Order

Build karo **top to bottom**. Upar er gulo niche er guloর dependency,
tai sequence maintain kora mandatory.

---

## PHASE 1 — AUTH (Foundation)

> Login system na thakle kichui kaj korbe na. Sob kichuর age ei phase complete koro.

| # | Method | Endpoint | Description | Auth |
|---|--------|----------|-------------|------|
| 1 | POST | `/api/v1/auth/register` | User register + OTP email patha | No |
| 2 | POST | `/api/v1/auth/verify-email` | OTP diye email verify koro | No |
| 3 | POST | `/api/v1/auth/resend-otp` | OTP expire hole notun OTP patha | No |
| 4 | POST | `/api/v1/auth/login` | Email+password diye login, token pao | No |
| 5 | POST | `/api/v1/auth/refresh-token` | Refresh token diye notun access token | No |
| 6 | POST | `/api/v1/auth/logout` | Refresh token invalidate koro | Yes |
| 7 | POST | `/api/v1/auth/forgot-password` | Reset link/OTP email e patha | No |
| 8 | POST | `/api/v1/auth/reset-password` | Token diye notun password set koro | No |

---

## PHASE 2 — USER PROFILE

> Login thakle profile lagbe. Token test korar jonno o ei gulo dorkar.

| # | Method | Endpoint | Description | Auth | Role |
|---|--------|----------|-------------|------|------|
| 9 | GET | `/api/v1/users/me` | Nijer profile dekho | Yes | Any |
| 10 | PATCH | `/api/v1/users/me` | Profile update koro (name, phone) | Yes | Any |
| 11 | PATCH | `/api/v1/users/me/avatar` | Profile picture change koro | Yes | Any |
| 12 | PATCH | `/api/v1/users/me/password` | Password change koro (old+new) | Yes | Any |
| 13 | DELETE | `/api/v1/users/me` | Nijer account deactivate koro | Yes | Any |

---

## PHASE 3 — ADMIN: USER MANAGEMENT

> Admin panel er base. Category/Product er age admin thakte hobe.

| # | Method | Endpoint | Description | Auth | Role |
|---|--------|----------|-------------|------|------|
| 14 | GET | `/api/v1/admin/users` | Sob user list (paginated, filter by role/status) | Yes | Admin+ |
| 15 | GET | `/api/v1/admin/users/:id` | Ekta user er detail | Yes | Admin+ |
| 16 | PATCH | `/api/v1/admin/users/:id/status` | User active/inactive/ban koro | Yes | Admin+ |
| 17 | PATCH | `/api/v1/admin/users/:id/role` | User er role change koro | Yes | Super Admin |
| 18 | DELETE | `/api/v1/admin/users/:id` | User delete koro | Yes | Super Admin |

---

## PHASE 4 — CATEGORY

> Product er age category lagbe (product e category_id foreign key ache).

| # | Method | Endpoint | Description | Auth | Role |
|---|--------|----------|-------------|------|------|
| 19 | POST | `/api/v1/categories` | Notun category banao (parent o hote pare) | Yes | Admin+ |
| 20 | GET | `/api/v1/categories` | Sob category list (tree structure) | No | Public |
| 21 | GET | `/api/v1/categories/:id` | Ekta category detail + subcategories | No | Public |
| 22 | PATCH | `/api/v1/categories/:id` | Category update koro | Yes | Admin+ |
| 23 | DELETE | `/api/v1/categories/:id` | Category delete koro | Yes | Admin+ |

---

## PHASE 5 — VENDOR

> Vendor profile na thakle product create hobe na (product e vendor_id ache).

| # | Method | Endpoint | Description | Auth | Role |
|---|--------|----------|-------------|------|------|
| 24 | POST | `/api/v1/vendors/apply` | Vendor application submit koro | Yes | Customer |
| 25 | GET | `/api/v1/vendors/me` | Nijer vendor profile dekho | Yes | Vendor |
| 26 | PATCH | `/api/v1/vendors/me` | Vendor shop info update koro | Yes | Vendor |
| 27 | GET | `/api/v1/vendors` | Sob vendor list (public) | No | Public |
| 28 | GET | `/api/v1/vendors/:id` | Ekta vendor public profile | No | Public |
| 29 | GET | `/api/v1/admin/vendors` | Admin: sob vendor + status | Yes | Admin+ |
| 30 | PATCH | `/api/v1/admin/vendors/:id/approve` | Vendor approve koro | Yes | Admin+ |
| 31 | PATCH | `/api/v1/admin/vendors/:id/reject` | Vendor reject koro | Yes | Admin+ |

---

## PHASE 6 — PRODUCT

> Core business logic. Category + Vendor ready na hole shuru koro na.

| # | Method | Endpoint | Description | Auth | Role |
|---|--------|----------|-------------|------|------|
| 32 | POST | `/api/v1/products` | Notun product create koro (image upload) | Yes | Vendor |
| 33 | GET | `/api/v1/products` | Sob product list (filter, search, paginate) | No | Public |
| 34 | GET | `/api/v1/products/:id` | Ekta product detail | No | Public |
| 35 | PATCH | `/api/v1/products/:id` | Product info update koro | Yes | Vendor (own) |
| 36 | DELETE | `/api/v1/products/:id` | Product delete koro | Yes | Vendor (own) / Admin |
| 37 | GET | `/api/v1/vendors/me/products` | Nijer sob product list | Yes | Vendor |
| 38 | PATCH | `/api/v1/products/:id/inventory` | Stock quantity update koro | Yes | Vendor (own) |

---

## PHASE 7 — CART

> Order er age cart lagbe. Cart item gulo order e convert hoy.

| # | Method | Endpoint | Description | Auth | Role |
|---|--------|----------|-------------|------|------|
| 39 | GET | `/api/v1/cart` | Nijer cart dekho | Yes | Customer |
| 40 | POST | `/api/v1/cart/items` | Cart e product add koro | Yes | Customer |
| 41 | PATCH | `/api/v1/cart/items/:itemId` | Cart item quantity change koro | Yes | Customer |
| 42 | DELETE | `/api/v1/cart/items/:itemId` | Cart theke item remove koro | Yes | Customer |
| 43 | DELETE | `/api/v1/cart` | Puro cart clear koro | Yes | Customer |

---

## PHASE 8 — ORDER

> Cart theke order create hoy. Payment + Shipment er parent.

| # | Method | Endpoint | Description | Auth | Role |
|---|--------|----------|-------------|------|------|
| 44 | POST | `/api/v1/orders` | Cart theke order place koro | Yes | Customer |
| 45 | GET | `/api/v1/orders` | Nijer sob order list | Yes | Customer |
| 46 | GET | `/api/v1/orders/:id` | Ekta order detail | Yes | Customer (own) |
| 47 | PATCH | `/api/v1/orders/:id/cancel` | Order cancel koro (pending hole) | Yes | Customer (own) |
| 48 | GET | `/api/v1/vendors/me/orders` | Vendor er oder ashা sob order | Yes | Vendor |
| 49 | PATCH | `/api/v1/vendors/me/orders/:id/status` | Order status update koro | Yes | Vendor |
| 50 | GET | `/api/v1/admin/orders` | Admin: sob order | Yes | Admin+ |
| 51 | PATCH | `/api/v1/admin/orders/:id/status` | Admin: order status forcefully change | Yes | Admin+ |

---

## PHASE 9 — PAYMENT

> Order place holeo payment alag e process hoy.

| # | Method | Endpoint | Description | Auth | Role |
|---|--------|----------|-------------|------|------|
| 52 | POST | `/api/v1/payments/initiate` | Order er jonno payment shuru koro | Yes | Customer |
| 53 | POST | `/api/v1/payments/webhook` | Payment gateway callback (Stripe/SSLCommerz) | No | Gateway |
| 54 | GET | `/api/v1/payments/:orderId` | Ekta order er payment info | Yes | Customer (own) |
| 55 | GET | `/api/v1/admin/payments` | Admin: sob payment records | Yes | Admin+ |

---

## PHASE 10 — SHIPMENT & DELIVERY

> Payment er por delivery start hoy.

| # | Method | Endpoint | Description | Auth | Role |
|---|--------|----------|-------------|------|------|
| 56 | POST | `/api/v1/shipments` | Order er jonno shipment create koro | Yes | Admin/Vendor |
| 57 | GET | `/api/v1/shipments/:orderId` | Order er shipment status | Yes | Customer (own) |
| 58 | PATCH | `/api/v1/shipments/:id/status` | Delivery status update koro | Yes | Delivery Person |
| 59 | GET | `/api/v1/delivery/my-deliveries` | Delivery person er assigned deliveries | Yes | Delivery Person |

---

## PHASE 11 — REVIEWS & RATINGS

> Order complete hobar por review dewa jay.

| # | Method | Endpoint | Description | Auth | Role |
|---|--------|----------|-------------|------|------|
| 60 | POST | `/api/v1/products/:id/reviews` | Product e review + rating dao | Yes | Customer (delivered) |
| 61 | GET | `/api/v1/products/:id/reviews` | Product er sob review | No | Public |
| 62 | PATCH | `/api/v1/reviews/:id` | Nijer review edit koro | Yes | Customer (own) |
| 63 | DELETE | `/api/v1/reviews/:id` | Review delete koro | Yes | Customer (own) / Admin |

---

## PHASE 12 — WISHLIST

> Cart er alternative. User favorite products save kore rakhe.

| # | Method | Endpoint | Description | Auth | Role |
|---|--------|----------|-------------|------|------|
| 64 | POST | `/api/v1/wishlist/items` | Product wishlist e add koro | Yes | Customer |
| 65 | GET | `/api/v1/wishlist` | Nijer wishlist dekho | Yes | Customer |
| 66 | DELETE | `/api/v1/wishlist/items/:productId` | Wishlist theke item remove koro | Yes | Customer |
| 67 | DELETE | `/api/v1/wishlist` | Puro wishlist clear koro | Yes | Customer |
| 68 | POST | `/api/v1/wishlist/move-to-cart` | Wishlist item cart e move koro | Yes | Customer |

---

## PHASE 13 — USER ADDRESSES

> Order place korar time shipping address lagbe. Multiple address support.

| # | Method | Endpoint | Description | Auth | Role |
|---|--------|----------|-------------|------|------|
| 69 | POST | `/api/v1/users/me/addresses` | Notun address add koro | Yes | Any |
| 70 | GET | `/api/v1/users/me/addresses` | Sob saved address dekho | Yes | Any |
| 71 | GET | `/api/v1/users/me/addresses/:id` | Ekta address detail | Yes | Any |
| 72 | PATCH | `/api/v1/users/me/addresses/:id` | Address update koro | Yes | Any |
| 73 | DELETE | `/api/v1/users/me/addresses/:id` | Address delete koro | Yes | Any |
| 74 | PATCH | `/api/v1/users/me/addresses/:id/default` | Default address set koro | Yes | Any |

---

## PHASE 14 — COUPONS & DISCOUNTS

> Discount system. Admin create kore, customer cart e apply kore.

| # | Method | Endpoint | Description | Auth | Role |
|---|--------|----------|-------------|------|------|
| 75 | POST | `/api/v1/admin/coupons` | Notun coupon create koro | Yes | Admin+ |
| 76 | GET | `/api/v1/admin/coupons` | Sob coupon list (paginated) | Yes | Admin+ |
| 77 | GET | `/api/v1/admin/coupons/:id` | Ekta coupon detail + usage stats | Yes | Admin+ |
| 78 | PATCH | `/api/v1/admin/coupons/:id` | Coupon update koro | Yes | Admin+ |
| 79 | DELETE | `/api/v1/admin/coupons/:id` | Coupon delete koro | Yes | Admin+ |
| 80 | POST | `/api/v1/cart/apply-coupon` | Cart e coupon apply koro | Yes | Customer |
| 81 | DELETE | `/api/v1/cart/coupon` | Cart theke coupon remove koro | Yes | Customer |
| 82 | POST | `/api/v1/coupons/validate` | Coupon valid kina check koro (checkout e) | Yes | Customer |

---

## PHASE 15 — RETURNS & REFUNDS

> Order delivered hobar por return/refund request korte para.

| # | Method | Endpoint | Description | Auth | Role |
|---|--------|----------|-------------|------|------|
| 83 | POST | `/api/v1/orders/:id/return` | Return request submit koro (reason + items) | Yes | Customer |
| 84 | GET | `/api/v1/returns` | Nijer sob return request | Yes | Customer |
| 85 | GET | `/api/v1/returns/:id` | Ekta return detail + status | Yes | Customer (own) |
| 86 | PATCH | `/api/v1/returns/:id/cancel` | Return request cancel koro | Yes | Customer (own) |
| 87 | GET | `/api/v1/admin/returns` | Admin: sob return request (filter by status) | Yes | Admin+ |
| 88 | PATCH | `/api/v1/admin/returns/:id/approve` | Return approve + refund initiate koro | Yes | Admin+ |
| 89 | PATCH | `/api/v1/admin/returns/:id/reject` | Return reject koro (reason diye) | Yes | Admin+ |

---

## PHASE 16 — NOTIFICATIONS

> In-app notification system. Order update, promo, system alerts.

| # | Method | Endpoint | Description | Auth | Role |
|---|--------|----------|-------------|------|------|
| 90 | GET | `/api/v1/notifications` | Nijer sob notification (paginated) | Yes | Any |
| 91 | GET | `/api/v1/notifications/unread-count` | Unread notification count | Yes | Any |
| 92 | PATCH | `/api/v1/notifications/:id/read` | Ekta notification mark as read | Yes | Any |
| 93 | PATCH | `/api/v1/notifications/read-all` | Sob notification read mark koro | Yes | Any |
| 94 | DELETE | `/api/v1/notifications/:id` | Notification delete koro | Yes | Any |
| 95 | PATCH | `/api/v1/notifications/preferences` | Email/push notification preferences update | Yes | Any |

---

## PHASE 17 — PRODUCT VARIANTS & ATTRIBUTES

> Size, Color, Material er moto variants. Product er extended catalog.

| # | Method | Endpoint | Description | Auth | Role |
|---|--------|----------|-------------|------|------|
| 96 | POST | `/api/v1/products/:id/variants` | Product e variant add koro (size/color combo) | Yes | Vendor (own) |
| 97 | GET | `/api/v1/products/:id/variants` | Product er sob variant list | No | Public |
| 98 | PATCH | `/api/v1/variants/:id` | Variant price/stock update koro | Yes | Vendor (own) |
| 99 | DELETE | `/api/v1/variants/:id` | Variant delete koro | Yes | Vendor (own) |
| 100 | POST | `/api/v1/admin/attributes` | Global attribute create (Size, Color, Material) | Yes | Admin+ |
| 101 | GET | `/api/v1/admin/attributes` | Sob attribute + values list | Yes | Admin+ |
| 102 | PATCH | `/api/v1/admin/attributes/:id` | Attribute update koro | Yes | Admin+ |
| 103 | DELETE | `/api/v1/admin/attributes/:id` | Attribute delete koro | Yes | Admin+ |

---

## PHASE 18 — SEARCH & DISCOVERY

> Advanced search, autocomplete, featured/trending products.

| # | Method | Endpoint | Description | Auth | Role |
|---|--------|----------|-------------|------|------|
| 104 | GET | `/api/v1/search` | Global search — products, categories, vendors | No | Public |
| 105 | GET | `/api/v1/search/suggestions` | Search autocomplete (as-you-type) | No | Public |
| 106 | GET | `/api/v1/products/featured` | is_featured=1 product list | No | Public |
| 107 | GET | `/api/v1/products/trending` | Most ordered/viewed products | No | Public |
| 108 | GET | `/api/v1/products/related/:id` | Ekta product er related products | No | Public |

---

## PHASE 19 — FLASH SALES & DEALS

> Time-limited sale events. Admin create kore, customer dekhe.

| # | Method | Endpoint | Description | Auth | Role |
|---|--------|----------|-------------|------|------|
| 109 | POST | `/api/v1/admin/flash-sales` | Flash sale event create koro | Yes | Admin+ |
| 110 | GET | `/api/v1/admin/flash-sales` | Admin: sob flash sale list | Yes | Admin+ |
| 111 | PATCH | `/api/v1/admin/flash-sales/:id` | Flash sale update koro (time, discount) | Yes | Admin+ |
| 112 | DELETE | `/api/v1/admin/flash-sales/:id` | Flash sale delete koro | Yes | Admin+ |
| 113 | GET | `/api/v1/flash-sales` | Active flash sales (public) | No | Public |
| 114 | GET | `/api/v1/flash-sales/:id` | Ekta flash sale detail + products | No | Public |
| 115 | POST | `/api/v1/admin/flash-sales/:id/products` | Flash sale e product add koro | Yes | Admin+ |

---

## PHASE 20 — BRAND MANAGEMENT

> Product brand tracking. Nike, Samsung, etc.

| # | Method | Endpoint | Description | Auth | Role |
|---|--------|----------|-------------|------|------|
| 116 | POST | `/api/v1/admin/brands` | Notun brand create koro | Yes | Admin+ |
| 117 | GET | `/api/v1/brands` | Sob brand list (public) | No | Public |
| 118 | GET | `/api/v1/brands/:id` | Ekta brand detail + product count | No | Public |
| 119 | PATCH | `/api/v1/admin/brands/:id` | Brand update koro | Yes | Admin+ |
| 120 | DELETE | `/api/v1/admin/brands/:id` | Brand delete koro | Yes | Admin+ |
| 121 | GET | `/api/v1/brands/:id/products` | Brand er sob product list | No | Public |

---

## PHASE 21 — ADMIN: DASHBOARD & ANALYTICS

> Admin control center. Business KPIs at a glance.

| # | Method | Endpoint | Description | Auth | Role |
|---|--------|----------|-------------|------|------|
| 122 | GET | `/api/v1/admin/dashboard/overview` | Total users, orders, revenue summary cards | Yes | Admin+ |
| 123 | GET | `/api/v1/admin/dashboard/revenue` | Revenue chart data (daily/weekly/monthly) | Yes | Admin+ |
| 124 | GET | `/api/v1/admin/dashboard/top-products` | Best selling products (by quantity/revenue) | Yes | Admin+ |
| 125 | GET | `/api/v1/admin/dashboard/top-vendors` | Best performing vendors | Yes | Admin+ |
| 126 | GET | `/api/v1/admin/dashboard/top-customers` | Top spending customers | Yes | Admin+ |
| 127 | GET | `/api/v1/admin/dashboard/order-stats` | Order status distribution (pie chart data) | Yes | Admin+ |
| 128 | GET | `/api/v1/admin/dashboard/category-stats` | Sales by category breakdown | Yes | Admin+ |
| 129 | GET | `/api/v1/admin/dashboard/recent-activity` | Recent orders, signups, reviews feed | Yes | Admin+ |

---

## PHASE 22 — VENDOR: DASHBOARD & ANALYTICS

> Vendor nijer shop er performance dekhe.

| # | Method | Endpoint | Description | Auth | Role |
|---|--------|----------|-------------|------|------|
| 130 | GET | `/api/v1/vendors/me/dashboard/overview` | Revenue, orders, product count summary | Yes | Vendor |
| 131 | GET | `/api/v1/vendors/me/dashboard/revenue` | Revenue trend chart (last 30 days) | Yes | Vendor |
| 132 | GET | `/api/v1/vendors/me/dashboard/top-products` | Nijer best selling products | Yes | Vendor |
| 133 | GET | `/api/v1/vendors/me/dashboard/order-stats` | Order status breakdown | Yes | Vendor |
| 134 | GET | `/api/v1/vendors/me/dashboard/inventory-alerts` | Low stock products list | Yes | Vendor |
| 135 | GET | `/api/v1/vendors/me/dashboard/reviews` | Recent reviews + average rating | Yes | Vendor |

---

## PHASE 23 — SUPPORT TICKETS

> Customer help desk. User ticket raise kore, admin reply kore.

| # | Method | Endpoint | Description | Auth | Role |
|---|--------|----------|-------------|------|------|
| 136 | POST | `/api/v1/support/tickets` | Notun support ticket create koro | Yes | Any |
| 137 | GET | `/api/v1/support/tickets` | Nijer sob ticket list | Yes | Any |
| 138 | GET | `/api/v1/support/tickets/:id` | Ekta ticket detail + reply thread | Yes | Any (own) |
| 139 | POST | `/api/v1/support/tickets/:id/replies` | Ticket e reply koro | Yes | Any (own/admin) |
| 140 | PATCH | `/api/v1/support/tickets/:id/close` | Ticket close/resolve koro | Yes | Any (own/admin) |
| 141 | GET | `/api/v1/admin/support/tickets` | Admin: sob ticket (filter by status/priority) | Yes | Admin+ |
| 142 | PATCH | `/api/v1/admin/support/tickets/:id/assign` | Ticket admin/agent ke assign koro | Yes | Admin+ |

---

## PHASE 24 — PRODUCT Q&A

> Customer product somporkhe question kore, vendor/admin answer dey.

| # | Method | Endpoint | Description | Auth | Role |
|---|--------|----------|-------------|------|------|
| 143 | POST | `/api/v1/products/:id/questions` | Product e question post koro | Yes | Customer |
| 144 | GET | `/api/v1/products/:id/questions` | Product er sob question + answers | No | Public |
| 145 | POST | `/api/v1/questions/:id/answers` | Question e answer dao | Yes | Vendor / Admin |
| 146 | PATCH | `/api/v1/questions/:questionId/answers/:answerId/helpful` | Answer helpful vote deo | Yes | Customer |
| 147 | DELETE | `/api/v1/questions/:id` | Question delete koro | Yes | Admin / Owner |

---

## PHASE 25 — BANNERS & PROMOTIONS

> Homepage/category banners. Admin manage kore.

| # | Method | Endpoint | Description | Auth | Role |
|---|--------|----------|-------------|------|------|
| 148 | POST | `/api/v1/admin/banners` | Notun banner create koro (image + link) | Yes | Admin+ |
| 149 | GET | `/api/v1/admin/banners` | Admin: sob banner list | Yes | Admin+ |
| 150 | GET | `/api/v1/banners` | Active banners public e dekho (homepage) | No | Public |
| 151 | PATCH | `/api/v1/admin/banners/:id` | Banner update koro | Yes | Admin+ |
| 152 | DELETE | `/api/v1/admin/banners/:id` | Banner delete koro | Yes | Admin+ |
| 153 | PATCH | `/api/v1/admin/banners/:id/toggle` | Banner active/inactive toggle | Yes | Admin+ |

---

## PHASE 26 — INVENTORY MANAGEMENT

> Stock tracking. Vendor nij e manage kore, admin oversee kore.

| # | Method | Endpoint | Description | Auth | Role |
|---|--------|----------|-------------|------|------|
| 154 | GET | `/api/v1/vendors/me/inventory` | Nijer sob product er inventory list | Yes | Vendor |
| 155 | PATCH | `/api/v1/vendors/me/inventory/:productId` | Inventory manually adjust koro | Yes | Vendor (own) |
| 156 | GET | `/api/v1/admin/inventory` | Admin: sob product er inventory | Yes | Admin+ |
| 157 | GET | `/api/v1/admin/inventory/low-stock` | Low stock alert list (below reorder_level) | Yes | Admin+ |
| 158 | POST | `/api/v1/admin/inventory/restock` | Bulk restock koro (multiple products) | Yes | Admin+ |

---

## PHASE 27 — SHIPPING ZONES & RATES

> Delivery zone + cost configuration. Admin setup kore.

| # | Method | Endpoint | Description | Auth | Role |
|---|--------|----------|-------------|------|------|
| 159 | POST | `/api/v1/admin/shipping-zones` | Notun shipping zone create koro | Yes | Admin+ |
| 160 | GET | `/api/v1/admin/shipping-zones` | Sob shipping zone list | Yes | Admin+ |
| 161 | PATCH | `/api/v1/admin/shipping-zones/:id` | Zone update koro | Yes | Admin+ |
| 162 | DELETE | `/api/v1/admin/shipping-zones/:id` | Zone delete koro | Yes | Admin+ |
| 163 | POST | `/api/v1/admin/shipping-zones/:id/rates` | Zone e shipping rate add koro | Yes | Admin+ |
| 164 | GET | `/api/v1/shipping/calculate` | Pincode/address diye shipping cost calculate | No | Public |

---

## PHASE 28 — TAX CONFIGURATION

> GST/VAT rules. Category/region based tax setup.

| # | Method | Endpoint | Description | Auth | Role |
|---|--------|----------|-------------|------|------|
| 165 | POST | `/api/v1/admin/taxes` | Tax rule create koro (category/region based) | Yes | Admin+ |
| 166 | GET | `/api/v1/admin/taxes` | Sob tax rule list | Yes | Admin+ |
| 167 | PATCH | `/api/v1/admin/taxes/:id` | Tax rule update koro | Yes | Admin+ |
| 168 | DELETE | `/api/v1/admin/taxes/:id` | Tax rule delete koro | Yes | Admin+ |
| 169 | GET | `/api/v1/taxes/calculate` | Product/cart er applicable tax calculate koro | Yes | Customer |

---

## PHASE 29 — NEWSLETTER & SUBSCRIPTIONS

> Email marketing. Subscriber collect + blast send.

| # | Method | Endpoint | Description | Auth | Role |
|---|--------|----------|-------------|------|------|
| 170 | POST | `/api/v1/newsletter/subscribe` | Email newsletter subscribe koro | No | Public |
| 171 | DELETE | `/api/v1/newsletter/unsubscribe` | Unsubscribe koro (token diye) | No | Public |
| 172 | GET | `/api/v1/admin/newsletter/subscribers` | Admin: subscriber list + count | Yes | Admin+ |
| 173 | POST | `/api/v1/admin/newsletter/send` | Newsletter campaign blast send koro | Yes | Admin+ |

---

## PHASE 30 — AUDIT LOGS (Admin)

> Admin action tracking. Who did what, when.

| # | Method | Endpoint | Description | Auth | Role |
|---|--------|----------|-------------|------|------|
| 174 | GET | `/api/v1/admin/audit-logs` | Sob admin action logs (paginated) | Yes | Super Admin |
| 175 | GET | `/api/v1/admin/audit-logs/users/:id` | Ekta user er full action history | Yes | Super Admin |
| 176 | GET | `/api/v1/admin/audit-logs/orders/:id` | Ekta order er change history | Yes | Admin+ |
| 177 | DELETE | `/api/v1/admin/audit-logs` | Old logs purge koro (date range diye) | Yes | Super Admin |

---

## PHASE 31 — SYSTEM SETTINGS

> Platform-wide config. Payment gateway, mail, general settings.

| # | Method | Endpoint | Description | Auth | Role |
|---|--------|----------|-------------|------|------|
| 178 | GET | `/api/v1/admin/settings` | Sob system settings dekho | Yes | Super Admin |
| 179 | PATCH | `/api/v1/admin/settings` | General settings update koro | Yes | Super Admin |
| 180 | GET | `/api/v1/admin/settings/payment-gateways` | Payment gateway config dekho | Yes | Super Admin |
| 181 | PATCH | `/api/v1/admin/settings/payment-gateways` | Gateway API keys + config update koro | Yes | Super Admin |
| 182 | POST | `/api/v1/admin/settings/test-email` | Test email send koro (SMTP verify) | Yes | Super Admin |

---

## PHASE 32 — BULK OPERATIONS (Admin)

> Admin efficiency tools. Multiple records ek sathe manage.

| # | Method | Endpoint | Description | Auth | Role |
|---|--------|----------|-------------|------|------|
| 183 | PATCH | `/api/v1/admin/products/bulk/status` | Bulk product status change (IDs array) | Yes | Admin+ |
| 184 | DELETE | `/api/v1/admin/products/bulk` | Bulk product delete | Yes | Admin+ |
| 185 | PATCH | `/api/v1/admin/orders/bulk/status` | Bulk order status update | Yes | Admin+ |
| 186 | PATCH | `/api/v1/admin/users/bulk/status` | Bulk user status change | Yes | Admin+ |
| 187 | PATCH | `/api/v1/admin/categories/bulk/status` | Bulk category active/inactive toggle | Yes | Admin+ |
| 188 | POST | `/api/v1/admin/products/bulk/import` | CSV file theke bulk product import | Yes | Admin+ |

---

## PHASE 33 — EXPORT & REPORTS

> Data export for business reporting.

| # | Method | Endpoint | Description | Auth | Role |
|---|--------|----------|-------------|------|------|
| 189 | GET | `/api/v1/admin/export/orders` | Orders CSV/Excel export (date filter) | Yes | Admin+ |
| 190 | GET | `/api/v1/admin/export/products` | Products export | Yes | Admin+ |
| 191 | GET | `/api/v1/admin/export/users` | Users export | Yes | Admin+ |
| 192 | GET | `/api/v1/admin/export/payments` | Payments export | Yes | Admin+ |
| 193 | GET | `/api/v1/vendors/me/export/orders` | Vendor nijer orders export | Yes | Vendor |

---

## PHASE 34 — RECENTLY VIEWED & COMPARE

> UX features. User behavior tracking + product comparison.

| # | Method | Endpoint | Description | Auth | Role |
|---|--------|----------|-------------|------|------|
| 194 | POST | `/api/v1/users/me/recently-viewed` | Product view event track koro | Yes | Customer |
| 195 | GET | `/api/v1/users/me/recently-viewed` | Recently viewed products (last 20) | Yes | Customer |
| 196 | DELETE | `/api/v1/users/me/recently-viewed` | View history clear koro | Yes | Customer |
| 197 | POST | `/api/v1/compare` | Compare list e product add koro (max 4) | No | Public |
| 198 | GET | `/api/v1/compare` | Compare list — side-by-side specs | No | Public |

---

## PHASE 35 — DELIVERY PERSON MANAGEMENT

> Delivery workforce management. Admin assigns, delivery person updates.

| # | Method | Endpoint | Description | Auth | Role |
|---|--------|----------|-------------|------|------|
| 199 | POST | `/api/v1/admin/delivery-persons` | Delivery person account create koro | Yes | Admin+ |
| 200 | GET | `/api/v1/admin/delivery-persons` | Sob delivery person list | Yes | Admin+ |
| 201 | GET | `/api/v1/admin/delivery-persons/:id` | Ekta delivery person detail + stats | Yes | Admin+ |
| 202 | PATCH | `/api/v1/admin/delivery-persons/:id/status` | Active/inactive toggle | Yes | Admin+ |
| 203 | PATCH | `/api/v1/admin/shipments/:id/assign` | Shipment delivery person ke assign koro | Yes | Admin+ |
| 204 | GET | `/api/v1/delivery/profile` | Nijer delivery profile + stats dekho | Yes | Delivery Person |
| 205 | PATCH | `/api/v1/delivery/location` | Current GPS location update koro | Yes | Delivery Person |

---

## PHASE 36 — AFFILIATE & REFERRAL

> Referral marketing. User refer kore commission pay.

| # | Method | Endpoint | Description | Auth | Role |
|---|--------|----------|-------------|------|------|
| 206 | POST | `/api/v1/affiliate/register` | Affiliate program e join koro | Yes | Customer |
| 207 | GET | `/api/v1/affiliate/me` | Nijer affiliate profile + referral code | Yes | Customer |
| 208 | GET | `/api/v1/affiliate/me/referrals` | Referred users list + conversion status | Yes | Customer |
| 209 | GET | `/api/v1/affiliate/me/earnings` | Commission earnings history | Yes | Customer |
| 210 | GET | `/api/v1/admin/affiliates` | Admin: sob affiliate list + total earnings | Yes | Admin+ |

---

## PHASE 37 — STORE PAGES & SEO

> Static content pages. About, T&C, Privacy Policy, etc.

| # | Method | Endpoint | Description | Auth | Role |
|---|--------|----------|-------------|------|------|
| 211 | POST | `/api/v1/admin/pages` | Static page create koro (slug + content) | Yes | Admin+ |
| 212 | GET | `/api/v1/pages` | Sob published page list | No | Public |
| 213 | GET | `/api/v1/pages/:slug` | Ekta page er full content | No | Public |
| 214 | PATCH | `/api/v1/admin/pages/:id` | Page update koro (content, SEO meta) | Yes | Admin+ |
| 215 | DELETE | `/api/v1/admin/pages/:id` | Page delete koro | Yes | Admin+ |

---

## PHASE 38 — MEDIA / FILE MANAGER

> Centralized media management for admin.

| # | Method | Endpoint | Description | Auth | Role |
|---|--------|----------|-------------|------|------|
| 216 | POST | `/api/v1/admin/media` | File/image upload koro (Cloudinary) | Yes | Admin+ |
| 217 | GET | `/api/v1/admin/media` | Sob uploaded media list (paginated) | Yes | Admin+ |
| 218 | GET | `/api/v1/admin/media/:id` | Ekta media file detail | Yes | Admin+ |
| 219 | PATCH | `/api/v1/admin/media/:id` | Media metadata update koro (alt text, tags) | Yes | Admin+ |
| 220 | DELETE | `/api/v1/admin/media/:id` | Media delete koro (Cloudinary thekeo) | Yes | Admin+ |

---

## Summary — Build Order at a Glance

```
Phase 1:  Auth                         ( 8 endpoints)  ← Foundation, start here
Phase 2:  User Profile                 ( 5 endpoints)  ← Auth test + self-service
Phase 3:  Admin Users                  ( 5 endpoints)  ← Admin panel base
Phase 4:  Category                     ( 5 endpoints)  ← Product er dependency
Phase 5:  Vendor                       ( 8 endpoints)  ← Product er dependency
Phase 6:  Product                      ( 7 endpoints)  ← Core catalog
Phase 7:  Cart                         ( 5 endpoints)  ← Order er dependency
Phase 8:  Order                        ( 8 endpoints)  ← Main business flow
Phase 9:  Payment                      ( 4 endpoints)  ← Money handling
Phase 10: Shipment & Delivery          ( 4 endpoints)  ← Delivery tracking
Phase 11: Reviews & Ratings            ( 4 endpoints)  ← Post-purchase
Phase 12: Wishlist                     ( 5 endpoints)  ← UX feature
Phase 13: User Addresses               ( 6 endpoints)  ← Order dependency
Phase 14: Coupons & Discounts          ( 8 endpoints)  ← Marketing
Phase 15: Returns & Refunds            ( 7 endpoints)  ← After-sales
Phase 16: Notifications                ( 6 endpoints)  ← Engagement
Phase 17: Product Variants & Attributes( 8 endpoints)  ← Advanced catalog
Phase 18: Search & Discovery           ( 5 endpoints)  ← UX
Phase 19: Flash Sales & Deals          ( 7 endpoints)  ← Promotions
Phase 20: Brand Management             ( 6 endpoints)  ← Catalog extension
Phase 21: Admin Dashboard & Analytics  ( 8 endpoints)  ← BI / Reporting
Phase 22: Vendor Dashboard & Analytics ( 6 endpoints)  ← Vendor BI
Phase 23: Support Tickets              ( 7 endpoints)  ← Help desk
Phase 24: Product Q&A                  ( 5 endpoints)  ← Community
Phase 25: Banners & Promotions         ( 6 endpoints)  ← CMS
Phase 26: Inventory Management         ( 5 endpoints)  ← Stock control
Phase 27: Shipping Zones & Rates       ( 6 endpoints)  ← Logistics config
Phase 28: Tax Configuration            ( 5 endpoints)  ← Finance
Phase 29: Newsletter & Subscriptions   ( 4 endpoints)  ← Email marketing
Phase 30: Audit Logs                   ( 4 endpoints)  ← Compliance
Phase 31: System Settings              ( 5 endpoints)  ← Platform config
Phase 32: Bulk Operations              ( 6 endpoints)  ← Admin efficiency
Phase 33: Export & Reports             ( 5 endpoints)  ← Data export
Phase 34: Recently Viewed & Compare    ( 5 endpoints)  ← UX
Phase 35: Delivery Person Management   ( 7 endpoints)  ← Workforce
Phase 36: Affiliate & Referral         ( 5 endpoints)  ← Growth
Phase 37: Store Pages & SEO            ( 5 endpoints)  ← CMS / SEO
Phase 38: Media / File Manager         ( 5 endpoints)  ← Asset management

TOTAL: 220 endpoints
```

---

## Currently Built

### Phase 1 — Auth
- [x] `POST /api/v1/auth/register` — #1
- [ ] `POST /api/v1/auth/verify-email` — #2
- [ ] `POST /api/v1/auth/resend-otp` — #3
- [ ] `POST /api/v1/auth/login` — #4
- [ ] `POST /api/v1/auth/refresh-token` — #5
- [ ] `POST /api/v1/auth/logout` — #6
- [ ] `POST /api/v1/auth/forgot-password` — #7
- [ ] `POST /api/v1/auth/reset-password` — #8

### Phase 2 — User Profile
- [ ] `GET    /api/v1/users/me` — #9
- [ ] `PATCH  /api/v1/users/me` — #10
- [ ] `PATCH  /api/v1/users/me/avatar` — #11
- [ ] `PATCH  /api/v1/users/me/password` — #12
- [ ] `DELETE /api/v1/users/me` — #13

### Phase 3 — Admin: User Management
- [ ] `GET    /api/v1/admin/users` — #14
- [ ] `GET    /api/v1/admin/users/:id` — #15
- [ ] `PATCH  /api/v1/admin/users/:id/status` — #16
- [ ] `PATCH  /api/v1/admin/users/:id/role` — #17
- [ ] `DELETE /api/v1/admin/users/:id` — #18

### Phase 4 — Category
- [ ] `POST   /api/v1/categories` — #19
- [ ] `GET    /api/v1/categories` — #20
- [ ] `GET    /api/v1/categories/:id` — #21
- [ ] `PATCH  /api/v1/categories/:id` — #22
- [ ] `DELETE /api/v1/categories/:id` — #23

### Phase 5 — Vendor
- [ ] `POST  /api/v1/vendors/apply` — #24
- [ ] `GET   /api/v1/vendors/me` — #25
- [ ] `PATCH /api/v1/vendors/me` — #26
- [ ] `GET   /api/v1/vendors` — #27
- [ ] `GET   /api/v1/vendors/:id` — #28
- [ ] `GET   /api/v1/admin/vendors` — #29
- [ ] `PATCH /api/v1/admin/vendors/:id/approve` — #30
- [ ] `PATCH /api/v1/admin/vendors/:id/reject` — #31

### Phase 6 — Product
- [ ] `POST   /api/v1/products` — #32
- [ ] `GET    /api/v1/products` — #33
- [ ] `GET    /api/v1/products/:id` — #34
- [ ] `PATCH  /api/v1/products/:id` — #35
- [ ] `DELETE /api/v1/products/:id` — #36
- [ ] `GET    /api/v1/vendors/me/products` — #37
- [ ] `PATCH  /api/v1/products/:id/inventory` — #38

### Phase 7 — Cart
- [ ] `GET    /api/v1/cart` — #39
- [ ] `POST   /api/v1/cart/items` — #40
- [ ] `PATCH  /api/v1/cart/items/:itemId` — #41
- [ ] `DELETE /api/v1/cart/items/:itemId` — #42
- [ ] `DELETE /api/v1/cart` — #43

### Phase 8 — Order
- [ ] `POST  /api/v1/orders` — #44
- [ ] `GET   /api/v1/orders` — #45
- [ ] `GET   /api/v1/orders/:id` — #46
- [ ] `PATCH /api/v1/orders/:id/cancel` — #47
- [ ] `GET   /api/v1/vendors/me/orders` — #48
- [ ] `PATCH /api/v1/vendors/me/orders/:id/status` — #49
- [ ] `GET   /api/v1/admin/orders` — #50
- [ ] `PATCH /api/v1/admin/orders/:id/status` — #51

### Phase 9 — Payment
- [ ] `POST /api/v1/payments/initiate` — #52
- [ ] `POST /api/v1/payments/webhook` — #53
- [ ] `GET  /api/v1/payments/:orderId` — #54
- [ ] `GET  /api/v1/admin/payments` — #55

### Phase 10 — Shipment & Delivery
- [ ] `POST  /api/v1/shipments` — #56
- [ ] `GET   /api/v1/shipments/:orderId` — #57
- [ ] `PATCH /api/v1/shipments/:id/status` — #58
- [ ] `GET   /api/v1/delivery/my-deliveries` — #59

### Phase 11 — Reviews & Ratings
- [ ] `POST   /api/v1/products/:id/reviews` — #60
- [ ] `GET    /api/v1/products/:id/reviews` — #61
- [ ] `PATCH  /api/v1/reviews/:id` — #62
- [ ] `DELETE /api/v1/reviews/:id` — #63

### Phase 12 — Wishlist
- [ ] `POST   /api/v1/wishlist/items` — #64
- [ ] `GET    /api/v1/wishlist` — #65
- [ ] `DELETE /api/v1/wishlist/items/:productId` — #66
- [ ] `DELETE /api/v1/wishlist` — #67
- [ ] `POST   /api/v1/wishlist/move-to-cart` — #68

### Phase 13 — User Addresses
- [ ] `POST   /api/v1/users/me/addresses` — #69
- [ ] `GET    /api/v1/users/me/addresses` — #70
- [ ] `GET    /api/v1/users/me/addresses/:id` — #71
- [ ] `PATCH  /api/v1/users/me/addresses/:id` — #72
- [ ] `DELETE /api/v1/users/me/addresses/:id` — #73
- [ ] `PATCH  /api/v1/users/me/addresses/:id/default` — #74

### Phase 14 — Coupons & Discounts
- [ ] `POST   /api/v1/admin/coupons` — #75
- [ ] `GET    /api/v1/admin/coupons` — #76
- [ ] `GET    /api/v1/admin/coupons/:id` — #77
- [ ] `PATCH  /api/v1/admin/coupons/:id` — #78
- [ ] `DELETE /api/v1/admin/coupons/:id` — #79
- [ ] `POST   /api/v1/cart/apply-coupon` — #80
- [ ] `DELETE /api/v1/cart/coupon` — #81
- [ ] `POST   /api/v1/coupons/validate` — #82

### Phase 15 — Returns & Refunds
- [ ] `POST  /api/v1/orders/:id/return` — #83
- [ ] `GET   /api/v1/returns` — #84
- [ ] `GET   /api/v1/returns/:id` — #85
- [ ] `PATCH /api/v1/returns/:id/cancel` — #86
- [ ] `GET   /api/v1/admin/returns` — #87
- [ ] `PATCH /api/v1/admin/returns/:id/approve` — #88
- [ ] `PATCH /api/v1/admin/returns/:id/reject` — #89

### Phase 16 — Notifications
- [ ] `GET   /api/v1/notifications` — #90
- [ ] `GET   /api/v1/notifications/unread-count` — #91
- [ ] `PATCH /api/v1/notifications/:id/read` — #92
- [ ] `PATCH /api/v1/notifications/read-all` — #93
- [ ] `DELETE /api/v1/notifications/:id` — #94
- [ ] `PATCH /api/v1/notifications/preferences` — #95

### Phase 17 — Product Variants & Attributes
- [ ] `POST   /api/v1/products/:id/variants` — #96
- [ ] `GET    /api/v1/products/:id/variants` — #97
- [ ] `PATCH  /api/v1/variants/:id` — #98
- [ ] `DELETE /api/v1/variants/:id` — #99
- [ ] `POST   /api/v1/admin/attributes` — #100
- [ ] `GET    /api/v1/admin/attributes` — #101
- [ ] `PATCH  /api/v1/admin/attributes/:id` — #102
- [ ] `DELETE /api/v1/admin/attributes/:id` — #103

### Phase 18 — Search & Discovery
- [ ] `GET /api/v1/search` — #104
- [ ] `GET /api/v1/search/suggestions` — #105
- [ ] `GET /api/v1/products/featured` — #106
- [ ] `GET /api/v1/products/trending` — #107
- [ ] `GET /api/v1/products/related/:id` — #108

### Phase 19 — Flash Sales & Deals
- [ ] `POST   /api/v1/admin/flash-sales` — #109
- [ ] `GET    /api/v1/admin/flash-sales` — #110
- [ ] `PATCH  /api/v1/admin/flash-sales/:id` — #111
- [ ] `DELETE /api/v1/admin/flash-sales/:id` — #112
- [ ] `GET    /api/v1/flash-sales` — #113
- [ ] `GET    /api/v1/flash-sales/:id` — #114
- [ ] `POST   /api/v1/admin/flash-sales/:id/products` — #115

### Phase 20 — Brand Management
- [ ] `POST   /api/v1/admin/brands` — #116
- [ ] `GET    /api/v1/brands` — #117
- [ ] `GET    /api/v1/brands/:id` — #118
- [ ] `PATCH  /api/v1/admin/brands/:id` — #119
- [ ] `DELETE /api/v1/admin/brands/:id` — #120
- [ ] `GET    /api/v1/brands/:id/products` — #121

### Phase 21 — Admin Dashboard & Analytics
- [ ] `GET /api/v1/admin/dashboard/overview` — #122
- [ ] `GET /api/v1/admin/dashboard/revenue` — #123
- [ ] `GET /api/v1/admin/dashboard/top-products` — #124
- [ ] `GET /api/v1/admin/dashboard/top-vendors` — #125
- [ ] `GET /api/v1/admin/dashboard/top-customers` — #126
- [ ] `GET /api/v1/admin/dashboard/order-stats` — #127
- [ ] `GET /api/v1/admin/dashboard/category-stats` — #128
- [ ] `GET /api/v1/admin/dashboard/recent-activity` — #129

### Phase 22 — Vendor Dashboard & Analytics
- [ ] `GET /api/v1/vendors/me/dashboard/overview` — #130
- [ ] `GET /api/v1/vendors/me/dashboard/revenue` — #131
- [ ] `GET /api/v1/vendors/me/dashboard/top-products` — #132
- [ ] `GET /api/v1/vendors/me/dashboard/order-stats` — #133
- [ ] `GET /api/v1/vendors/me/dashboard/inventory-alerts` — #134
- [ ] `GET /api/v1/vendors/me/dashboard/reviews` — #135

### Phase 23 — Support Tickets
- [ ] `POST  /api/v1/support/tickets` — #136
- [ ] `GET   /api/v1/support/tickets` — #137
- [ ] `GET   /api/v1/support/tickets/:id` — #138
- [ ] `POST  /api/v1/support/tickets/:id/replies` — #139
- [ ] `PATCH /api/v1/support/tickets/:id/close` — #140
- [ ] `GET   /api/v1/admin/support/tickets` — #141
- [ ] `PATCH /api/v1/admin/support/tickets/:id/assign` — #142

### Phase 24 — Product Q&A
- [ ] `POST  /api/v1/products/:id/questions` — #143
- [ ] `GET   /api/v1/products/:id/questions` — #144
- [ ] `POST  /api/v1/questions/:id/answers` — #145
- [ ] `PATCH /api/v1/questions/:questionId/answers/:answerId/helpful` — #146
- [ ] `DELETE /api/v1/questions/:id` — #147

### Phase 25 — Banners & Promotions
- [ ] `POST  /api/v1/admin/banners` — #148
- [ ] `GET   /api/v1/admin/banners` — #149
- [ ] `GET   /api/v1/banners` — #150
- [ ] `PATCH /api/v1/admin/banners/:id` — #151
- [ ] `DELETE /api/v1/admin/banners/:id` — #152
- [ ] `PATCH /api/v1/admin/banners/:id/toggle` — #153

### Phase 26 — Inventory Management
- [ ] `GET   /api/v1/vendors/me/inventory` — #154
- [ ] `PATCH /api/v1/vendors/me/inventory/:productId` — #155
- [ ] `GET   /api/v1/admin/inventory` — #156
- [ ] `GET   /api/v1/admin/inventory/low-stock` — #157
- [ ] `POST  /api/v1/admin/inventory/restock` — #158

### Phase 27 — Shipping Zones & Rates
- [ ] `POST   /api/v1/admin/shipping-zones` — #159
- [ ] `GET    /api/v1/admin/shipping-zones` — #160
- [ ] `PATCH  /api/v1/admin/shipping-zones/:id` — #161
- [ ] `DELETE /api/v1/admin/shipping-zones/:id` — #162
- [ ] `POST   /api/v1/admin/shipping-zones/:id/rates` — #163
- [ ] `GET    /api/v1/shipping/calculate` — #164

### Phase 28 — Tax Configuration
- [ ] `POST   /api/v1/admin/taxes` — #165
- [ ] `GET    /api/v1/admin/taxes` — #166
- [ ] `PATCH  /api/v1/admin/taxes/:id` — #167
- [ ] `DELETE /api/v1/admin/taxes/:id` — #168
- [ ] `GET    /api/v1/taxes/calculate` — #169

### Phase 29 — Newsletter & Subscriptions
- [ ] `POST   /api/v1/newsletter/subscribe` — #170
- [ ] `DELETE /api/v1/newsletter/unsubscribe` — #171
- [ ] `GET    /api/v1/admin/newsletter/subscribers` — #172
- [ ] `POST   /api/v1/admin/newsletter/send` — #173

### Phase 30 — Audit Logs
- [ ] `GET    /api/v1/admin/audit-logs` — #174
- [ ] `GET    /api/v1/admin/audit-logs/users/:id` — #175
- [ ] `GET    /api/v1/admin/audit-logs/orders/:id` — #176
- [ ] `DELETE /api/v1/admin/audit-logs` — #177

### Phase 31 — System Settings
- [ ] `GET   /api/v1/admin/settings` — #178
- [ ] `PATCH /api/v1/admin/settings` — #179
- [ ] `GET   /api/v1/admin/settings/payment-gateways` — #180
- [ ] `PATCH /api/v1/admin/settings/payment-gateways` — #181
- [ ] `POST  /api/v1/admin/settings/test-email` — #182

### Phase 32 — Bulk Operations
- [ ] `PATCH  /api/v1/admin/products/bulk/status` — #183
- [ ] `DELETE /api/v1/admin/products/bulk` — #184
- [ ] `PATCH  /api/v1/admin/orders/bulk/status` — #185
- [ ] `PATCH  /api/v1/admin/users/bulk/status` — #186
- [ ] `PATCH  /api/v1/admin/categories/bulk/status` — #187
- [ ] `POST   /api/v1/admin/products/bulk/import` — #188

### Phase 33 — Export & Reports
- [ ] `GET /api/v1/admin/export/orders` — #189
- [ ] `GET /api/v1/admin/export/products` — #190
- [ ] `GET /api/v1/admin/export/users` — #191
- [ ] `GET /api/v1/admin/export/payments` — #192
- [ ] `GET /api/v1/vendors/me/export/orders` — #193

### Phase 34 — Recently Viewed & Compare
- [ ] `POST   /api/v1/users/me/recently-viewed` — #194
- [ ] `GET    /api/v1/users/me/recently-viewed` — #195
- [ ] `DELETE /api/v1/users/me/recently-viewed` — #196
- [ ] `POST   /api/v1/compare` — #197
- [ ] `GET    /api/v1/compare` — #198

### Phase 35 — Delivery Person Management
- [ ] `POST  /api/v1/admin/delivery-persons` — #199
- [ ] `GET   /api/v1/admin/delivery-persons` — #200
- [ ] `GET   /api/v1/admin/delivery-persons/:id` — #201
- [ ] `PATCH /api/v1/admin/delivery-persons/:id/status` — #202
- [ ] `PATCH /api/v1/admin/shipments/:id/assign` — #203
- [ ] `GET   /api/v1/delivery/profile` — #204
- [ ] `PATCH /api/v1/delivery/location` — #205

### Phase 36 — Affiliate & Referral
- [ ] `POST /api/v1/affiliate/register` — #206
- [ ] `GET  /api/v1/affiliate/me` — #207
- [ ] `GET  /api/v1/affiliate/me/referrals` — #208
- [ ] `GET  /api/v1/affiliate/me/earnings` — #209
- [ ] `GET  /api/v1/admin/affiliates` — #210

### Phase 37 — Store Pages & SEO
- [ ] `POST   /api/v1/admin/pages` — #211
- [ ] `GET    /api/v1/pages` — #212
- [ ] `GET    /api/v1/pages/:slug` — #213
- [ ] `PATCH  /api/v1/admin/pages/:id` — #214
- [ ] `DELETE /api/v1/admin/pages/:id` — #215

### Phase 38 — Media / File Manager
- [ ] `POST   /api/v1/admin/media` — #216
- [ ] `GET    /api/v1/admin/media` — #217
- [ ] `GET    /api/v1/admin/media/:id` — #218
- [ ] `PATCH  /api/v1/admin/media/:id` — #219
- [ ] `DELETE /api/v1/admin/media/:id` — #220

---

**Progress: 1 / 220 endpoints complete**
