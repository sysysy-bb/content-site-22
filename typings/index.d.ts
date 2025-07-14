declare module '*.html';
declare module 'history';
declare module 'jeasy';
declare module 'classnames';
interface Window {
	apstag: any;
	ima: any;
	adsTag: any;
	ENV_MAP: any;
	APP_PROPS: any;
	_tfa: any; // taboola
	_googCsa: any;
	dataLayer: any;
	androidClient: any
}

declare module "*.svg" {
	const value: any;
	export default value;
}

declare module "*.png" {
	const value: any;
	export default value;
}

declare module "*.jpg" {
	const value: any;
	export default value;
}
