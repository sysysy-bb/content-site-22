import { useState, useEffect } from 'preact/hooks';
import { Swiper, HeaderMobile } from '@components'
import { details, fetchList } from '@stores';
import { trackBiEvent, gtmEvent, getBrowser, adsComponentsInit } from '@utils';
import styles from './style.less';
import { ICategory, ICategoryList, IContent, IContentList, IEnvMap } from '@types';
import { PATTERN, REG_SEARCH_TAG, REG_CONTENT_PAGINATION } from '@constants';
import ShowCard from './ShowCard';

const adsMap: any = {};
const recommendAds = [
	{
		zone_key: '300x100_mobile_content_bottom_1',
		position: 1,
		width: 300,
		height: 100
	}
]

let imgElements: any = [];

interface IProps {
	seoDetailsData: IContent;
	seoEnvMap: IEnvMap;
	seoCategoryListData: Array<ICategory>;
	seoCategoryDataList: ICategoryList;
}
export default function App(props: IProps) {

	const { seoDetailsData, seoEnvMap, seoCategoryListData, seoCategoryDataList } = props;
	let { id, title, content, published_time, category_name, imgs } = seoDetailsData;
	const { zoneMap, imgDomain, siteId, creativeId, theme, timeEnable } = seoEnvMap;
	const { logo } = theme || {};
	const [listData, setListData] = useState([]);
	const [showMore, setShowMore] = useState(false);
	const [contentHtml, setContentHtml] = useState(content);
	const [time, setTime] = useState(null);
	const [loading, setLoading] = useState(false);
	const [imgArr, setImgArr] = useState([]);
	const showTime = timeEnable && timeEnable.enable === false ? false : true;
	const [list, setList] = useState([]);
	const [detailT, setDetailT] = useState<IContent>();
	const isSpecial = siteId === "24788157";
	const [detailTContentHtml, setDetailTContentHtml] = useState("");
	const renderAdsDOM = (id: string, sizeW: number, sizeH: number) => {
		const adsId = `ads-dom-${id}`;
		if (!adsMap[adsId]) {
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
		// 找到当前分类的数据
		// const matched = seoCategoryDataList.find(item => item.category_name === category_name);
		if (seoCategoryDataList) {
			// 过滤掉与当前内容 id 相同的数据
			const filteredList = seoCategoryDataList.listData.filter(item => item.id !== id);
			setList(filteredList);
		}
	}, [seoCategoryDataList, category_name, id]);



	useEffect(() => {

		if (list.length > 0) {
			details(list[3].path, siteId).then((res: any) => {
				setDetailT(res.data.data);
			})
		}
	}, [list])


	useEffect(() => {
		// 发送gtm事件: 内容页进入事件
		gtmEvent('content_pv', {
			event_label: title
		});
		stringHtmlInsetAdDom(content);
		if (imgs && imgs.length) {
			const w = document.documentElement.clientWidth;
			const useWebp = getBrowser() !== 'safari';
			const suffix = useWebp ? '.webp' : '.jpeg';
			const _imgs = imgs.map(item => `${imgDomain}/image/${w * 1.5}*450/${item}${suffix}?type=news_icon`);
			setImgArr(_imgs);
		}
		adsComponentsInit().then(() => {
			window.adsTag.cmd.push(() => {
				Object.keys(adsMap).forEach(adsId => {
					const { width, height, zoneId } = adsMap[adsId];
					const dom = document.querySelector(`[data-ads-id="${adsId}"]`);
					window.adsTag.renderAds(dom, width, height, zoneId);
				});
			});
		});
		fetchList({
			page_size: 10,
			page_index: 1,
			last_published_time: published_time,
			last_id: id,
			category: category_name,
			site_id: siteId
		}).then((res: IContentList) => {
			const { data } = res;
			setListData(data);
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

	useEffect(() => {
		if (detailT && detailT.content) {
			// 这里可以直接用 stringHtmlInsetAdDom 的逻辑
			const parser = new DOMParser();
			const doc = parser.parseFromString(detailT.content, 'text/html');
			let pElements: any = [];
			if (isSpecial) {
				imgElements = doc.querySelectorAll('img');
				imgElements.forEach((img: HTMLElement, index: number) => {
					img.setAttribute('loading', 'lazy');
					const adDom = createAdDom(`detailT-content-ad-${index}`);
					img.insertAdjacentElement('afterend', adDom);
				})
			} else {
				pElements = doc.querySelectorAll('p');
				if (detailT.imgs && detailT.imgs.length) {
					const w = document.documentElement.clientWidth;
					const useWebp = getBrowser() !== 'safari';
					const suffix = useWebp ? '.webp' : '.jpeg';
					detailT.imgs.forEach((url, index) => {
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
			}
			let innerHtml = doc.documentElement.querySelector('body').innerHTML;
			innerHtml = innerHtml.replace(PATTERN, replacer);
			innerHtml = innerHtml.replace(REG_SEARCH_TAG, '');
			innerHtml = innerHtml.replace(REG_CONTENT_PAGINATION, '');
			setDetailTContentHtml(innerHtml);
		}
	}, [detailT]);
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
	// const stringHtmlInsetAdDom = (stringHtml: string) => {
	// 	const parser = new DOMParser();
	// 	const doc = parser.parseFromString(stringHtml, 'text/html');
	// 	let pElements: any = [];
	// 	if (isSpecial) {
	// 		imgElements = doc.querySelectorAll('img');
	// 		imgElements.forEach((img: HTMLElement, index: number) => {
	// 			img.setAttribute('loading', 'lazy');
	// 			const adDom = createAdDom(`content-ad-${index}`);
	// 			img.insertAdjacentElement('afterend', adDom);
	// 		})
	// 	} else {
	// 		// 包装 h3 标签下的文本内容
	// 		const h3Elements = doc.querySelectorAll('h3');
	// 		h3Elements.forEach(h3 => {
	// 			let nextNode = h3.nextSibling;
	// 			while (nextNode && (nextNode.nodeType !== Node.TEXT_NODE || !nextNode.textContent.trim())) {
	// 				nextNode = nextNode.nextSibling;
	// 			}
	// 			if (nextNode && nextNode.nodeType === Node.TEXT_NODE) {
	// 				const p = doc.createElement('p');
	// 				p.textContent = nextNode.textContent;
	// 				nextNode.parentNode.replaceChild(p, nextNode);
	// 			}
	// 		});
	// 		let pElements = doc.querySelectorAll('p');
	// 		// const secondParagraph = pElements[0];
	// 		// if (secondParagraph) {
	// 		// 	const relatedAdDom = createAdDom('related-searches');
	// 		// 	secondParagraph.appendChild(relatedAdDom);
	// 		// }
	// 		const bannerAdDom1 = pElements[0];
	// 		if (bannerAdDom1) {
	// 			const bannerDom = createAdDom('content-ad-1');
	// 			bannerAdDom1.appendChild(bannerDom);
	// 		}
	// 		const bannerAdDom2 = pElements[3];
	// 		if (bannerAdDom2) {
	// 			const bannerDom = createAdDom('content-ad-2');
	// 			bannerAdDom2.appendChild(bannerDom);
	// 		}
	// 		// if (bannerAdDom2) {
	// 		// 	const relatedAdDom = createAdDom('related-searches-2');
	// 		// 	bannerAdDom2.appendChild(relatedAdDom);
	// 		// }
	// 		const bannerAdDom3 = pElements[6];
	// 		if (bannerAdDom3) {
	// 			const bannerDom = createAdDom('content-ad-3');
	// 			bannerAdDom3.appendChild(bannerDom);
	// 		}
	// 	}

	// 	// 内容中清除 Relatedsearches 标识
	// 	let relatedSearchesElements = Array.from(pElements).filter(p => p.textContent.trim() === "Relatedsearches");
	// 	relatedSearchesElements.forEach(p => {
	// 		p.parentNode.removeChild(p);
	// 	})

	// 	let innerHtml = doc.documentElement.querySelector('body').innerHTML;
	// 	innerHtml = innerHtml.replace(PATTERN, replacer);
	// 	innerHtml = innerHtml.replace(REG_SEARCH_TAG, '');
	// 	innerHtml = innerHtml.replace(REG_CONTENT_PAGINATION, '');
	// 	setContentHtml(innerHtml);
	// }
	// 给返回的内容里面插入渲染ad的dom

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

	const handleMoreClick = () => {
		window.adsTag.cmd.push(() => {
			if (isSpecial) {
				imgElements.forEach((_: HTMLElement, index: number) => {
					if (index === 0) {
						window.adsTag.renderAds(document.querySelector(`#content-ad-${index}`), 300, 250, zoneMap['300x250_mobile_content_middle_1']);
					}
				})
			} else {
				if (document.querySelector('#content-ad-1')) {
					window.adsTag.renderAds(document.querySelector('#content-ad-1'), 300, 250, zoneMap['300x250_mobile_content_middle_1']);
				}
				if (document.querySelector('#content-ad-2')) {
					window.adsTag.renderAds(document.querySelector('#content-ad-2'), 300, 250, zoneMap['300x250_mobile_content_middle_2']);
				}
				if (document.querySelector('#content-ad-3')) {
					window.adsTag.renderAds(document.querySelector('#content-ad-3'), 300, 250, zoneMap['300x250_mobile_content_middle_3']);
				}
			}
		});
		// 相关搜索广告配置
		// const pageOptions = {
		// 	...SEARCH_AD_OPTIONS
		// }
		// let resultsPageBaseUrl = '//' + location.host + '/title/search-query';
		// if (DREAME_SITE.includes(siteId)) {
		// 	resultsPageBaseUrl = '//site-record.asia/title/search-query'
		// }
		// pageOptions.query = title;
		// pageOptions.terms = title.replace(/ /gi, ',');
		// pageOptions.resultsPageBaseUrl = resultsPageBaseUrl;
		// window._googCsa('ads', pageOptions, rsblock1, rsblock2);
		setShowMore(false);
	}

	const renderImg = () => {
		if (imgArr.length) {
			if (imgArr.length === 1) {
				return (
					<div className="carousel">
						<img src={imgArr[0]} alt="" />
					</div>
				)
			}
			if (imgArr.length > 1) {
				return (
					<>
						<div className="carousel">
							<Swiper swiperName="swiper_1" swiperList={imgArr} swiperHeight={250} swipeWidth={document.documentElement.clientWidth - 32} swiperGap={0} />
						</div>
					</>
				)
			}
		} else {
			return null
		}
	}

	if (!loading) {
		return null
	}
	function formatDateTimeLocal(timeString: string) {
		const date = new Date(timeString)
		const year = date.getFullYear()
		const month = String(date.getMonth() + 1).padStart(2, "0")
		const day = String(date.getDate()).padStart(2, "0")
		const hours = String(date.getHours()).padStart(2, "0")
		const mins = String(date.getMinutes()).padStart(2, "0")
		return `${year}-${month}-${day} ${hours}:${mins}`
	}

	return (
		<>
			<HeaderMobile seoEnvMap={seoEnvMap} useMenu={false} seoCategoryListData={seoCategoryListData} seoActiveCategory={category_name} />
			<section className={styles["content-wrap"]}>
				<div className={styles["content-text"]}>
					<div className={styles["text-wrap"]} >
						{/* { renderImg() } */}
						<h1 className={styles["title"]}>
							{title}
							{showTime && <span className={styles["title-time"]}>
								{
									formatDateTimeLocal(published_time)
								}
							</span>}
						</h1>
						{/* <BarHeader headerName="Instructions"/> */}
						<div className={styles["text"]} dangerouslySetInnerHTML={{ __html: contentHtml }} />
					</div>
				</div>
				<div className={styles["show-more"]}>
					<div className={styles["show-title"]}>
						{category_name}
					</div>
					<div className={styles["show-card"]}>
						{
							list.length >= 3 && list.slice(0, 3).map((item, index) => {
								return <ShowCard category={category_name} imgDomain={imgDomain} creativeId={creativeId} seoEnvMap={seoEnvMap} content={item} />
							})
						}
					</div>
				</div>
				{
					detailT && (
						<div className={styles["detail-more"]}>
							<div className={styles["content-text"]}>
								<div className={styles["text-wrap"]}>
									<h1 className={styles["title"]}>
										{detailT.title}
										{showTime && <span className={styles["title-time"]}>
											{
												formatDateTimeLocal(detailT.published_time)
											}
										</span>
										}
									</h1>
									<div className={styles["text"]} dangerouslySetInnerHTML={{ __html: detailTContentHtml }} />
								</div>
							</div>
						</div>
					)
				}

				<div className={styles["show-more"]}>
					<div className={styles["show-title"]}>
						{category_name}
					</div>
					<div className={styles["show-card"]}>
						{
							list.length >= 7 && list.slice(4, 7).map((item, index) => {
								return <ShowCard category={category_name} imgDomain={imgDomain} creativeId={creativeId} seoEnvMap={seoEnvMap} content={item} />
							})
						}
					</div>
				</div>
			</section>
		</>
	);
}
