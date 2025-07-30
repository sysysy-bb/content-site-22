import { useEffect, useState } from 'preact/hooks';
import { ICategory, IContent, IContentList, IEnvMap, ICategoryList } from '@types';
import { PageHeader, HeaderPc, Swiper, Footer } from '@components';
import { PATTERN, REG_SEARCH_TAG, REG_CONTENT_PAGINATION } from '@constants';
import { trackBiEvent, gtmEvent, getBrowser, adsComponentsInit, appendCreativeIdToHref, getFormattedDate, getFormattedDateTwo } from '@utils';
import styles from './style.less';
import { IndexSwiper } from '@components';
import { details } from '@stores';

const adsMap: any = {};
let imgElements: any = [];

interface IProps {
	seoDetailsData: IContent;
	seoCategoryListData: Array<ICategory>;
	seoEnvMap: IEnvMap;
	seoCategoryDataList: ICategoryList;
}

export default function App(props: IProps) {
	const { seoDetailsData, seoEnvMap, seoCategoryListData, seoCategoryDataList } = props;
	let { title, content, category_name = '', imgs, published_time, id } = seoDetailsData;
	const { zoneMap, noHeader, theme, imgDomain, siteId, creativeId, mainDomain, widgetId, timeEnable, lang } = seoEnvMap;
	const { logo } = theme || {};
	const [contentHtml, setContentHtml] = useState(content);
	const [time, setTime] = useState(null);
	const [loading, setLoading] = useState(false);
	const [imgArr, setImgArr] = useState([]);
	const [list, setList] = useState([]);
	const [detailT, setDetailT] = useState<IContent>();
	const [detail3, setDetail3] = useState<IContent>();
	const [detailTContentHtml, setDetailTContentHtml] = useState('');
	const [detail3ContentHtml, setDetail3ContentHtml] = useState('');
	const isSpecial = siteId === '24788157';
	const showTime = timeEnable && timeEnable.enable === false ? false : true;
	const [oneNum, setOneNum] = useState(4);
	const [twoNum, setTwoNum] = useState(9);

	useEffect(() => {
		var oneNums = Math.floor(Math.random() * 13) + 1;
		var twoNums = Math.floor(Math.random() * (20 - 13 + 1)) + 13;
		// console.log(oneNums, "oneNums");
		// console.log(twoNums, "twoNums");
		
		setOneNum(oneNums);
		setTwoNum(twoNums);
		// 找到当前分类的数据
		// const matched = seoCategoryDataList.find(item => item.category_name === category_name);
		if (seoCategoryDataList) {
			// 过滤掉与当前内容 id 相同的数据
			const excludeIds = [id];
			const excludeMIds = [ seoCategoryDataList.listData[oneNums]?.m_id, seoCategoryDataList.listData[twoNums]?.m_id];

			const filteredList = seoCategoryDataList.listData.filter(
				item => !excludeIds.includes(item.id)
			);
			const filteredLists = filteredList.filter(
				item => !excludeMIds.includes(item.m_id)
			);
			// console.log(seoCategoryDataList.listData[oneNums].id, "seoCategoryDataList.listData[oneNums].id");
			// console.log(seoCategoryDataList.listData[twoNums].id, "seoCategoryDataList.listData[twoNums].id");

			// console.log(filteredList, "filteredList");

			setList(filteredLists.length > 24 ? filteredLists.slice(0, 24) : filteredLists);
			// console.log(filteredList.length > 24 ? filteredList.slice(0, 24) : filteredList, "filteredList.length > 26 ? filteredList.slice(0, 26) : filteredList");

		}
	}, [seoCategoryDataList])

	useEffect(() => {
		if (list.length > 0) {
			// console.log(oneNum,"oneNum");
			// console.log(twoNum,"twoNum");
			// console.log(list,"list");
			
			
			if (seoCategoryDataList.listData.length > oneNum) {
				details(seoCategoryDataList.listData[oneNum]?.path, siteId).then((res: any) => {
					setDetailT(res.data.data);
				})
			} else {
				details(seoCategoryDataList.listData[4].path, siteId).then((res: any) => {
					setDetailT(res.data.data);
				})
			}
			if (seoCategoryDataList.listData.length > twoNum) {
				details(seoCategoryDataList.listData[twoNum]?.path, siteId).then((res: any) => {
					setDetail3(res.data.data);
				})
			} else {
				details(seoCategoryDataList.listData[9].path, siteId).then((res: any) => {
					setDetailT(res.data.data);
				})
			}
		}
	}, [list, oneNum, twoNum, siteId]);

	useEffect(() => {
		if (detailT && detailT.content) {
			setDetailTContentHtml(stringHtmlInsetAdDomForDetail(detailT.content, detailT.imgs));
		}
	}, [detailT, imgDomain]);

	// 处理 detail3 内容
	useEffect(() => {
		if (detail3 && detail3.content) {
			setDetail3ContentHtml(stringHtmlInsetAdDomForDetail(detail3.content, detail3.imgs));
		}
	}, [detail3, imgDomain]);

	function stringHtmlInsetAdDomForDetail(stringHtml: string, imgs?: string[]) {
		const parser = new DOMParser();
		const doc = parser.parseFromString(stringHtml, 'text/html');
		let pElements: any = [];
		pElements = doc.querySelectorAll('p');
		if (imgs && imgs.length) {
			const w = document.documentElement.clientWidth;
			const useWebp = getBrowser() !== 'safari';
			const suffix = useWebp ? '.webp' : '.jpeg';
			imgs.forEach((url, index) => {
				const targetP = pElements[index * 1];
				if (targetP) {
					const img = doc.createElement('img');
					img.src = `${imgDomain}/image/${w * 1.5}*450/${url}${suffix}?type=news_icon`;
					img.alt = `image-${index}`;
					img.loading = 'lazy';
					targetP.insertAdjacentElement('afterend', img);
				}
			});
		}
		let innerHtml = doc.documentElement.querySelector('body').innerHTML;
		innerHtml = innerHtml.replace(PATTERN, replacer);
		innerHtml = innerHtml.replace(REG_SEARCH_TAG, '');
		innerHtml = innerHtml.replace(REG_CONTENT_PAGINATION, '');
		return innerHtml;
	}
	// 发送事件
	const sendEvent = (event_name: string, pageCategory?: string) => {
		const params: any = {
			event_name,
			page_id: pageCategory || category_name
		}
		if (event_name === 'news_page_leave') {
			params.page_stayduration = (new Date().getTime() - time) / 1000
		}
		trackBiEvent(event_name, params);
	}

	useEffect(() => {
		// 发送gtm事件: 内容页进入事件
		gtmEvent('content_pv', {
			event_label: title
		});
		if (imgs && imgs.length) {
			const useWebp = getBrowser() !== 'safari';
			const suffix = useWebp ? '.webp' : '.jpeg';
			const _imgs = imgs.map(item => `${imgDomain}/image/1143*600/${item}${suffix}?type=news_icon`);
			setImgArr(_imgs);
		}
		stringHtmlInsetAdDom(content);
		adsComponentsInit().then(() => {
			window.adsTag.cmd.push(() => {
				const { adsTag } = window;
				const { detail_pc_right_300x250 } = zoneMap;
				const adsConfig = [
					{ containerSelector: '#detail-pc-right-ad-id', width: 300, height: 250, zone: detail_pc_right_300x250 }
				];
				adsConfig.forEach(({ containerSelector, width, height, zone }) => {
					const container = document.querySelector(containerSelector);
					if (container) {
						adsTag.renderAds(container, width, height, zone);
					}
				});
			});
		});
		setLoading(true);
		setTime(new Date().getTime());
	}, []);

	useEffect(() => {
		if (!loading) {
			return
		}
		sendEvent('news_page');
		let isSendLeave = false;

		window.addEventListener('pagehide', function () {
			if (!isSendLeave) {
				sendEvent('news_page_leave');
				isSendLeave = true;
			}
		}, false);
		window.addEventListener('pagehide', function () {
			if (!isSendLeave) {
				sendEvent('news_page_leave');
				isSendLeave = true;
			}
		}, false);
	}, [loading])

	const replacer = (reg: string, p1: string) => {
		return `<iframe width="100%" height="315px" src="https://www.youtube.com/embed/${p1}" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe/>`;
	}

	const createAdDom = (id: string) => {
		const dom = document.createElement('div');
		dom.setAttribute('id', id);
		dom.setAttribute('class', 'ad-wrap');
		return dom
	}

	// 给返回的内容里面插入渲染ad的dom
	const stringHtmlInsetAdDom = (stringHtml: string) => {
		const parser = new DOMParser();
		const doc = parser.parseFromString(stringHtml, 'text/html');
		let pElements: any = [];
		if (isSpecial) {
			imgElements = doc.querySelectorAll('img');
			imgElements.forEach((img: HTMLElement, index: number) => {
				img.setAttribute('loading', 'lazy');
				const adDom = createAdDom(`content-ad-${index}`);
				img.insertAdjacentElement('afterend', adDom);
			})
		} else {

			pElements = doc.querySelectorAll('p');
			if (imgs && imgs.length) {
				const w = document.documentElement.clientWidth;
				const useWebp = getBrowser() !== 'safari';
				const suffix = useWebp ? '.webp' : '.jpeg';


				imgs.forEach((url, index) => {
					const targetP = pElements[index * 1];
					if (targetP) {
						const img = doc.createElement('img');
						img.src = `${imgDomain}/image/${w * 1.5}*450/${url}${suffix}?type=news_icon`;
						img.alt = `image-${index}`;
						img.loading = 'lazy';
						targetP.insertAdjacentElement('afterend', img);
					}
				});
			}
			// 包装 h3 标签下的文本内容
			const h3Elements = doc.querySelectorAll('h3');
			h3Elements.forEach(h3 => {
				let nextNode = h3.nextSibling;
				while (nextNode && (nextNode.nodeType !== Node.TEXT_NODE || !nextNode.textContent.trim())) {
					nextNode = nextNode.nextSibling;
				}
				if (nextNode && nextNode.nodeType === Node.TEXT_NODE) {
					const p = doc.createElement('p');
					p.textContent = nextNode.textContent;
					nextNode.parentNode.replaceChild(p, nextNode);
				}
			});

			const bannerAdDom1 = pElements[0];
			if (bannerAdDom1) {
				const bannerDom = createAdDom('content-ad-1');
				bannerAdDom1.appendChild(bannerDom);
			}
			const bannerAdDom2 = pElements[3];
			if (bannerAdDom2) {
				const bannerDom = createAdDom('content-ad-2');
				bannerAdDom2.appendChild(bannerDom);
			}
			const bannerAdDom3 = pElements[6];
			if (bannerAdDom3) {
				const bannerDom = createAdDom('content-ad-3');
				bannerAdDom3.appendChild(bannerDom);
			}
		}
		// 内容清除 Relatedsearches 标识
		let relatedSearchesElements = Array.from(pElements).filter(p => p.textContent.trim() === "Relatedsearches");
		relatedSearchesElements.forEach(p => {
			p.parentNode.removeChild(p);
		})

		let innerHtml = doc.documentElement.querySelector('body').innerHTML;
		innerHtml = innerHtml.replace(PATTERN, replacer);
		innerHtml = innerHtml.replace(REG_SEARCH_TAG, '');
		innerHtml = innerHtml.replace(REG_CONTENT_PAGINATION, '');
		setContentHtml(innerHtml);
	}

	// 事件: 分类切换
	const onCategoryClick = (name: string) => {
		sendEvent('page_reach', name);
		window.location.href = appendCreativeIdToHref(`/list/${name}`, creativeId, widgetId);
	}

	const renderImg = () => {
		if (imgArr.length) {
			if (imgArr.length === 1) {
				return (
					<div className={styles["carousel"]}>
						<img src={imgArr[0]} alt="" />
					</div>

				)
			}
			if (imgArr.length > 1) {
				return (
					<div className={styles["carousel"]}>
						<Swiper swiperName="swiper_1" swiperList={imgArr} swiperHeight={563} swipeWidth={1114} swiperGap={0} />
					</div>
				)
			}
		} else {
			return null
		}
	}
	function renderDetailImg(imgs: string[] | undefined, swiperName: string = 'swiper_detail') {
		if (imgs && imgs.length) {
			const w = document.documentElement.clientWidth;
			const useWebp = getBrowser() !== 'safari';
			const suffix = useWebp ? '.webp' : '.jpeg';
			const imgArr = imgs.map(item => `${imgDomain}/image/${w * 1.5}*450/${item}${suffix}?type=news_icon`);
			if (imgArr.length === 1) {
				return (
					<div className={styles["carousel"]}>
						<img src={imgArr[0]} alt="" />
					</div>
				)
			}
			if (imgArr.length > 1) {
				return (
					<div className={styles["carousel"]}>
						<Swiper swiperName={swiperName} swiperList={imgArr} swiperHeight={563} swipeWidth={1114} swiperGap={0} />
					</div>
				)
			}
		}
		return null;
	}
	if (!loading) {
		return null
	}
	function renderBottom() {
		// console.log(list.length);

		const lists = list.slice(8)
		// console.log(list, "lists");

		const listData = [];
		for (let i = 0; i < lists.length; i += 4) {
			listData.push(lists.slice(i, i + 4));
		}
		return (
			<>
				{
					listData.map((item, index) => {
						return (
							<div className={styles["content-mid"]}>
								<IndexSwiper creativeId={creativeId} widgetId={widgetId} isShow={false} lang={lang} categoryList={item} imgDomain={imgDomain} />
							</div>
						)
					})
				}
			</>
		)
	}

	return (
		<section className={styles["content-wrap-pc"]}>
			<HeaderPc logo={theme.logo} seoEnvMap={seoEnvMap} searchResult={""} seoCategoryListData={seoCategoryListData} ActiveCategory={category_name} />
			<div className={styles["page-warp"]}>
				<div className={styles["content-warp"]}>
					<div className={styles["content-left-warp"]}>
						{
							showTime && (
								<div className={styles["time"]}>
									{getFormattedDateTwo(published_time)}
								</div>
							)
						}

						<h1 className={styles["title"]}>
							{title}
						</h1>
						{
							renderImg()
						}
						<div className={styles["content-text"]} dangerouslySetInnerHTML={{ __html: content }} />
					</div>
				</div>
				{
					list && list.length > 0 && (
						<div className={styles["content-mid"]}>
							<IndexSwiper creativeId={creativeId} widgetId={widgetId} isShow={false} lang={lang} categoryList={list.slice(0, list.length > 4 ? 4 : list.length)} imgDomain={imgDomain} />
						</div>
					)
				}
				{detailT && (
					<div className={styles["content-warp"]}>
						<div className={styles["content-left-warp"]}>
							{
								showTime && (
									<div className={styles["time"]}>
										{getFormattedDateTwo(detailT.published_time)}
									</div>
								)
							}

							<h1 className={styles["title"]}>
								{detailT.title}
							</h1>
							{/* {
								renderImg()
							} */}
							{renderDetailImg(detailT.imgs, 'swiper_detailT')}
							<div className={styles["content-text"]} dangerouslySetInnerHTML={{ __html: detailT.content }} />
						</div>
					</div>
				)}
				{
					list && list.length > 4 && (
						<div className={styles["content-mid"]}>
							<IndexSwiper creativeId={creativeId} widgetId={widgetId} isShow={false} lang={lang} categoryList={list.slice(4, list.length > 8 ? 8 : list.length)} imgDomain={imgDomain} />
						</div>
					)
				}

				{
					detail3 && (<div className={styles["content-warp"]}>
						<div className={styles["content-left-warp"]}>
							{
								showTime && (
									<div className={styles["time"]}>
										{getFormattedDateTwo(detail3.published_time)}
									</div>
								)
							}

							<h1 className={styles["title"]}>
								{detail3.title}
							</h1>
							{/* {
								renderImg()
							} */}
							{renderDetailImg(detail3.imgs, 'swiper_detail3')}
							<div className={styles["content-text"]} dangerouslySetInnerHTML={{ __html: detail3.content }} />
						</div>
					</div>)
				}
				{
					list && list.length > 8 && (
						renderBottom()
					)
				}


			</div>

			{/* <Footer seoEnvMap={seoEnvMap} /> */}
		</section>
	)
}
