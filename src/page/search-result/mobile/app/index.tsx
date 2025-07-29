import { useState, useEffect } from 'preact/hooks';
import { HeaderMobile ,ContentCard, Footer } from '@components'
import { fetchList } from '@stores';
import { trackBiEvent } from '@utils';
import styles from './style.less';

import { IContent, IContentList, IEnvMap } from '@types';

// 每次拉取条数
const PAGE_SIZE = 12;
let nowPage = 3;
let nowList: Array<IContent>;
// 是否启用拉取
let useFetch = false;
let category = '';
const adsMap: any = {};
const recommendAds = [
	{
		zone_key: '300x100_mobile_index_content_bottom_1',
		position: 1,
		width: 300,
		height: 100
	}
]
// import { appendCreativeIdToHref } from '@utils';
// 主域使用的site id
const MAIN_SITE_ID = '24791353';

interface IProps {
	seoActiveCategory: string;
	seoEnvMap: IEnvMap;
	seoNewsList: IContentList;
	seoIndexSwiper: IContentList;
	seoSearchResultList: Array<IContent>;
	seoSearchResult: string;
	seoCategoryListData: Array<string>;

}
export default function App(props: IProps) {
	const { seoCategoryListData, seoActiveCategory, seoEnvMap, seoSearchResultList ,seoSearchResult} = props;
	const { zoneMap, siteId, noHeader, isMobile, theme, imgDomain, creativeId } = seoEnvMap;
	const { logo } = theme || {};
	const [listData, setListData] = useState<Array<IContent>>(seoSearchResultList);
	const [activeCategory, setActiveCategory] = useState(seoActiveCategory);
	const [loading, setLoading] = useState(false);
	const [time, setTime] = useState(null);
	const [nextData, setNextData] = useState([]);
	const renderAdsDOM = (id: string, sizeW: number, sizeH: number) => {
		const adsId = `ads-dom-${id}`;
		if(!adsMap[adsId]) {
			adsMap[adsId] = {
				width: sizeW,
				height: sizeH,
				zoneId: zoneMap[id],
			};
		}
		return (
			<div data-ads-id={adsId}></div>
		);
	};
	useEffect(() => {
		window.addEventListener('scroll', function () {
			if (!useFetch && window.innerHeight + window.scrollY + 100 > document.body.offsetHeight) {
				nowPage = nowPage + 1;
				useFetch = true;
				setLoading(true);
				fetchList({
					page_size: PAGE_SIZE,
					page_index: nowPage,
					category: 'seoCategoryListData[0]',
					last_published_time: nextData[nextData.length - 1]?.published_time,
					last_id: nextData[nextData.length - 1]?.id,
					site_id: siteId
				}).then((res: IContentList) => {
					const { data } = res;
					nowList = listData.concat(data)
					// console.log(nowList, 'nowList')
					setNextData(data)
					setListData(prevListData => {
						const nowList = prevListData.concat(data);
						// console.log(nowList, 'nowList');
						return nowList; // Return the new array for the updated state
					});
					// 当存在数据 且 当前不为最后一页
					if (data && data.length === PAGE_SIZE) {
						useFetch = false;
					}
				}).finally(() => {
					setLoading(false);
				});
			}
		});
	}, []);
	// 发送事件
	const sendEvent = (event_name: string) => {
		const params:any = {
			event_name,
			page_id: category
		}
		if (event_name === 'page_leave') {
			params.page_stayduration = (new Date().getTime() - time) / 1000
		}
		trackBiEvent(event_name, params);
	}

	useEffect(() => {
		setLoading(true);
		setTime(new Date().getTime());
	}, []);

	// 绑定埋点事件
	useEffect(() => {
		if (!loading) {
			return
		}
		sendEvent('page_reach');
	}, [loading])


	return (
		<>
			<HeaderMobile seoEnvMap={seoEnvMap} useMenu={false} seoCategoryListData={seoCategoryListData} activeCategory={''}/>
					
			<Footer seoEnvMap={seoEnvMap}/>
		</>
	);
}
