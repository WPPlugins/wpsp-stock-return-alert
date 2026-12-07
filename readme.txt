=== WPSP Stock Return Alert ===
Contributors: wpsmallplugins
Tags: woocommerce, back in stock, restock, notify me, waitlist
Requires at least: 6.2
Tested up to: 7.1
Requires PHP: 7.4
Stable tag: 1.4.2
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Lets visitors ask to be emailed the moment an out-of-stock WooCommerce product is back in stock.

== Description ==

**WPSP Stock Return Alert** shows a simple "Notify me" form on any out-of-stock WooCommerce product page. A visitor enters their email, and the moment you restock that product, they get an automatic email telling them it is available again.

= Features =
* A "Notify me" form automatically appears on any out-of-stock WooCommerce product page
* One automatic email the moment a product's stock status changes back to "in stock", with an unsubscribe link
* Email confirmation (double opt-in) so nobody can sign up someone else's address; on by default for guests
* Spam protection on the form: a hidden honeypot field and a per-visitor limit
* Opt-ins list in the admin area — see every request and whether it's been notified yet
* Fully customizable form text and email subject/body, with placeholders for the product name and URL
* Full WordPress Privacy API support: policy content, data export, and data erasure for stored opt-ins
* Requires WooCommerce — this plugin has nothing to do without it

= Upgrade to Pro =
**WPSP Stock Return Alert Pro** adds per-variation notifications (a specific size or color, not just the whole product), a customizable branded email template, CSV export of your waitlist, and an analytics dashboard.

== Installation ==

1. Upload the `wpsp-stock-return-alert` folder to `/wp-content/plugins/`
2. Activate the plugin through the 'Plugins' menu in WordPress (requires WooCommerce to already be active)
3. Go to **WPSP Stock Return Alert → Settings** to customize the form and email text

== Frequently Asked Questions ==

= Does this require WooCommerce? =
Yes. This plugin has no purpose without it — the "Notify me" form only appears on WooCommerce product pages.

= Does the email actually get sent automatically? =
Yes. The moment a product's stock status changes to "in stock" — however you restock it, manually or via an import — every subscriber for that product is emailed automatically. Nothing needs to be triggered by hand.

= Why do visitors have to confirm their email address? =
So that nobody can add someone else's address to your waitlist. A guest receives a confirmation link first and is only added once they click it; a logged-in customer using their account email skips this step. You can turn it off, or edit the messages, under Settings → Confirmation. Requests that are never confirmed are deleted after seven days, and requests that have been emailed are deleted after 90 days.

= Can a customer stop the emails? =
Yes. Every restock email contains an unsubscribe link that removes the request.

= Will the notification email reach the customer's inbox? =
The email is sent by your own site through WordPress's standard mail function, so delivery depends on how your site sends mail. For the best results use an SMTP plugin or a transactional email service, and make sure your domain has SPF and DKIM set up.

= Is this plugin Multisite compatible? =
No, WPSP Stock Return Alert is designed for single-site use only.

= Where can I get support? =
Ask on the [WordPress.org support forum](https://wordpress.org/support/plugin/wpsp-stock-return-alert/) — the Support tab in the plugin's own settings links there too. WPSP Stock Return Alert Pro customers get priority support instead of the forum queue.

== Screenshots ==

1. The "Notify me" form on an out-of-stock product page
2. Settings page — customize the form and notification email
3. Opt-ins page — every request, and whether it's been notified

== Changelog ==

= 1.4.2 =
* Initial release on WordPress.org.
