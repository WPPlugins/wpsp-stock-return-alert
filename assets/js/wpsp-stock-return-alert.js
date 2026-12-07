( function ( WPSPStockReturnAlert ) {
	'use strict';

	if ( ! WPSPStockReturnAlert ) {
		return;
	}

	const initForm = () => {
		const form = document.getElementById( 'wpsp-stock-return-alert-form' );
		if ( ! form ) {
			return;
		}

		const emailField = document.getElementById( 'wpsp-stock-return-alert-email' );
		const response   = document.getElementById( 'wpsp-stock-return-alert-response' );
		const button      = form.querySelector( '.wpsp-stock-return-alert-form-wrap__button' );
		const honeypot    = form.querySelector( '[name="wpsp_sra_hp"]' );

		form.addEventListener( 'submit', ( e ) => {
			e.preventDefault();

			const email = emailField.value.trim();
			if ( ! email ) {
				response.textContent = WPSPStockReturnAlert.i18n.invalidEmail;
				response.hidden = false;
				return;
			}

			button.disabled = true;

			const requestOptin = () => {
				const body = new URLSearchParams( {
					action:     'wpsp_stock_return_alert_optin',
					nonce:      WPSPStockReturnAlert.nonce,
					product_id: WPSPStockReturnAlert.productId,
					email:      email,
					wpsp_sra_hp: honeypot ? honeypot.value : '',
				} );

				return fetch( WPSPStockReturnAlert.ajaxUrl, {
					method:  'POST',
					headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
					body:    body,
				} ).then( ( res ) => res.json() );
			};

			// The nonce printed in the page can stop matching the request (cached page, login or session change,
			// tab left open): fetch a fresh one with the same cookies and send the opt-in once more.
			const requestFreshNonce = () => fetch( WPSPStockReturnAlert.ajaxUrl, {
				method:  'POST',
				headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
				body:    new URLSearchParams( { action: 'wpsp_stock_return_alert_nonce' } ),
			} ).then( ( res ) => res.json() );

			requestOptin()
				.then( ( data ) => {
					if ( data && ! data.success && data.data && 'bad_nonce' === data.data.code ) {
						return requestFreshNonce().then( ( nonceData ) => {
							if ( nonceData && nonceData.success && nonceData.data && nonceData.data.nonce ) {
								WPSPStockReturnAlert.nonce = nonceData.data.nonce;
								return requestOptin();
							}
							return data;
						} );
					}
					return data;
				} )
				.then( ( data ) => {
					response.textContent = data && data.data && data.data.message ? data.data.message : WPSPStockReturnAlert.i18n.genericError;
					response.hidden = false;
					if ( data && data.success ) {
						form.querySelector( '.wpsp-stock-return-alert-form-wrap__email' ).value = '';
						button.disabled = true;
					} else {
						button.disabled = false;
					}
				} )
				.catch( () => {
					response.textContent = WPSPStockReturnAlert.i18n.genericError;
					response.hidden = false;
					button.disabled = false;
				} );
		} );
	};

	// The script can run after DOMContentLoaded has already fired, in which case waiting for it would never start the form.
	if ( 'loading' === document.readyState ) {
		document.addEventListener( 'DOMContentLoaded', initForm );
	} else {
		initForm();
	}

} )( window.WPSPStockReturnAlert || null );
