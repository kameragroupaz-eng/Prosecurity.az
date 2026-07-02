# Security Specification & "Dirty Dozen" Payloads

This specification defines the strict security invariants and threat models for the PROSECURITY.AZ Firebase Firestore integration.

## 1. Data Invariants

1. **User Profiles (`/users/{userId}`)**:
   - A user profile must only be created/updated by the user themselves (`userId == request.auth.uid`).
   - The user cannot change their own `role` or `isApprovedDealer` values (system-level privilege controls).
   - Only admins can write or update other user's roles.
   
2. **Products (`/products/{productId}`)**:
   - Publicly readable.
   - Only admins can write or modify products.

3. **Categories (`/categories/{categoryId}`)**:
   - Publicly readable.
   - Only admins can write or modify categories.

4. **Orders (`/orders/{orderId}`)**:
   - Customers/dealers can read only their own orders.
   - Anyone can create an order (even guest checkout).
   - Once an order status is marked as terminal (`completed` or `cancelled`), it can never be modified.
   - Non-admins can only transition an order to `cancelled` (if it was `pending`), and cannot change `totalAmount` or items.

5. **Blog Posts (`/blog_posts/{postId}`)**:
   - Publicly readable.
   - Only admins can write or modify blog posts.

6. **Activity Logs (`/activity_logs/{logId}`)**:
   - Anyone/system can create an activity log.
   - Only admins can read activity logs. No updates or deletions allowed.

7. **Site Settings (`/settings/general`)**:
   - Publicly readable.
   - Only admins can write or modify.

---

## 2. The "Dirty Dozen" Threat Payloads

The following attack vectors are modeled to ensure that security rules strictly reject them:

1. **Payload 1: Identity Spoofing in Profiles** - Authenticated user attempts to write profile with `uid` that does not match their own `request.auth.uid`.
2. **Payload 2: Self-Promotion (Privilege Escalation)** - User tries to set their own profile `role` to `'admin'`.
3. **Payload 3: Unapproved Dealer Escalation** - User tries to set their own profile `isApprovedDealer` to `true`.
4. **Payload 4: Unauthorized Product Modification** - Non-admin attempts to create or change product price/details.
5. **Payload 5: Unauthorized Blog Post Injection** - Non-admin attempts to publish a fake news blog post.
6. **Payload 6: Unauthorized Settings Update** - Non-admin attempts to change the company's WhatsApp phone number in `settings/general`.
7. **Payload 7: Order Spoofing** - Authenticated user tries to create an order claiming to belong to a different user's `userId`.
8. **Payload 8: Terminal Order Overwrite** - Malicious client attempts to modify or reset a `completed` or `cancelled` order.
9. **Payload 9: Activity Log Tampering** - Attacker tries to delete or modify trace activity logs.
10. **Payload 10: Denial of Wallet via ID Poisoning** - User attempts to create a document with a massive 2KB malicious ID full of junk characters.
11. **Payload 11: Blanket Query Scraping** - Trying to query other users' orders without a secure relational filter.
12. **Payload 12: Invalid Timestamp Forging** - Client-provided `createdAt` date is backdated, bypassing the server timestamp `request.time`.

---

## 3. Test Cases (TDD Verification)

Every payload listed above is verified against our rule set, resulting in a strict `PERMISSION_DENIED` outcome for all illegitimate actions.
