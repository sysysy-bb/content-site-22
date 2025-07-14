// 默认使用语言, 语言列表, 可以参考国家缩写对应表: https://yumingsuoxie.bmcx.com/
const API_PREFIX = '/feed';
const DEFAULT_SITE_ID = '24786993';
const API_GAME_BRIDGE_PREFIX = '/gamebridge/v1';

// 默认语言列表
const DEFAULT_LANGUAGE_LIST = [
	{
		code: "el",
		name: "希腊语",
		icon: "cr25pqg8pbgrpvgibbgg.webp",
	},
	{
		code: "es",
		name: "español",
		icon: "cfgv8fmrsfeil3iofkkg.webp",
	},
	{
		code: "pl",
		name: "Polskie",
		icon: "cfgv3oursfeil3iod04g.webp",
	},
	{
		code: "ja",
		name: "日本語",
		icon: "ce8p6t6rsfelhcij48tg.webp",
	},
	{
		code: "br",
		name: "Português (BR)",
		icon: "ce9b7vursfep4qjfjtcg.webp",
	},
	{
		code: "nl",
		name: "Nederlands (NL)",
		icon: "cfgv42ursfevmln3c5e0.webp",
	},
	{
		code: "fr",
		name: "Français",
		icon: "cfgv2gursfevmln3b9bg.webp",
	},
	{
		code: "pt",
		name: "Português",
		icon: "cfgv6hersfeil3ioej8g.webp",
	},
	{
		code: "en",
		name: "English",
		icon: "cfgv1bursfevmln3akj0.webp",
	},
	{
		code: "it",
		name: "Italia",
		icon: "cvhpooq6j49s72sgrjb0.webp",
	},
];

// 移动端zoneKey
const MOBILE_ZONE_KEY_LIST = [
   '300x100_mobile_content_bottom_1',
	'300x100_mobile_content_bottom_2',
	'300x100_mobile_index_content_bottom_1',
	'300x100_mobile_index_content_bottom_2',
	'300x250_mobile_content_middle_1',
	'300x250_mobile_content_middle_2',
	'300x250_mobile_content_middle_3',
	'300x250_mobile_content_top',
	'300x250_mobile_content_top_technology',
	'300x250_mobile_index_top',
	'300x250_mobile_index_top_technology',
	'300x250_mobile_template1_top',
    'sidewall',
    'interstitial_mobile',
	'interstitial_mobile_technology',
	"webInterstitial",
	"anchor"
]
// pc端zoneKey
const PC_ZONE_KEY_LIST = [
	'160x600_pc_category_left',
	'160x600_pc_category_right',
	'160x600_pc_content_left',
	'160x600_pc_content_right',
	'160x600_pc_index_left',
	'160x600_pc_index_right',
	'300x250_pc_index_left',
	'300x250_pc_index_right',
	'728x90_pc_index_list',
    'sidewall',
    'interstitial_pc',
	'interstitial_pc1',
	"webInterstitial",
	"anchor"
]


// 语言code列表
const LANGUAGE_CODE_LIST = ["es", "en", "fr", "pt", "it"];
module.exports = {
	API_PREFIX,
	DEFAULT_SITE_ID,
	API_GAME_BRIDGE_PREFIX,
	DEFAULT_LANGUAGE_LIST,
	LANGUAGE_CODE_LIST,
	MOBILE_ZONE_KEY_LIST,
	PC_ZONE_KEY_LIST
}
