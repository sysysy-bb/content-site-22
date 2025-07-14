// 常量: 环境
export const API_DOMAIN = process.env.API_DOMAIN;

// 常量: 当前构建的版本号
export const VERSION = process.env.VERSION;

// 常量: 当前构建的包名
export const BUILD_NAME = process.env.BUILD_NAME;

// 常量: ads tag链接地址
export const ADS_TAG_HREF = process.env.ADS_TAG_HREF;

// 常量: 接口前缀
export const API_PREFIX = '/feed';

// adsTag
export const ADS_TAG_SDK_ID = 'ads-tag-sdk';

export const SEARCH_AD_OPTIONS:any = {
	'pubId': 'partner-pub-2394312500644962',
	'styleId': '5924272452',
	'adsafe': 'low',
	'hl': 'en',
	'resultsPageQueryParam': 'query'
}

export const PATTERN = /\[embed\]https:\/\/youtube\.com\/watch\?v=(.*?)&amp;feature=oembed\[\/embed\]/g;

export const REG_SEARCH_TAG = /Related searches/g;

export const REG_CONTENT_PAGINATION = /<p>content-pagination<\/p>/g;
