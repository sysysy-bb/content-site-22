import { useState, useEffect } from 'preact/hooks';
import { IEnvMap, ICategory, IContent } from '@types';
import styles from './style.less';
import { HeaderPc, LinkOrA } from '@components';
import { IndexSwiper } from '@components';
import { getFormattedDateTwo } from '@utils';
import { details } from '@stores';
import { PATTERN, REG_SEARCH_TAG, REG_CONTENT_PAGINATION } from '@constants';
import { getBrowser } from '@utils';
import { Swiper } from '@components';
interface IProps {
	seoEnvMap: IEnvMap
	seoCategoryListData: Array<ICategory>;
	seoCategoryListItemData: Array<IContent>;
	seoCategory: string;
	seoDetailsData: IContent;
}


export default function App(props: IProps) {
	const { seoEnvMap, seoCategoryListData, seoCategoryListItemData, seoCategory, seoDetailsData } = props;
	const { theme, creativeId, widgetId, lang, imgDomain, timeEnable } = seoEnvMap;
	const showTime = timeEnable && timeEnable.enable === false ? false : true;
	const [detail1, setDetail1] = useState<IContent>();
	const [detail2, setDetail2] = useState<IContent>();
	const [detail3, setDetail3] = useState<IContent>();
	const [detail1ContentHtml, setDetail1ContentHtml] = useState('');
	const [detail2ContentHtml, setDetail2ContentHtml] = useState('');
	const [detail3ContentHtml, setDetail3ContentHtml] = useState('');
	useEffect(() => {
		// details(seoCategoryListItemData[4].path, seoEnvMap.siteId).then((res: any) => {
		// 	setDetail1(res.data.data);
		// })
		setDetail1ContentHtml(stringHtmlInsetAdDomForDetail(seoDetailsData.content, seoDetailsData.imgs))
		if(seoCategoryListItemData.length > 9) {
			details(seoCategoryListItemData[9].path, seoEnvMap.siteId).then((res: any) => {
			setDetail2(res.data.data);
		})
		}
		if(seoCategoryListItemData.length > 14) {
			details(seoCategoryListItemData[14].path, seoEnvMap.siteId).then((res: any) => {
				setDetail3(res.data.data);
			})
		}

	}, [seoCategoryListItemData])
	useEffect(() => {
		// if (detail1 && detail1.content) {
		// 	setDetail1ContentHtml(stringHtmlInsetAdDomForDetail(detail1.content, detail1.imgs));
		// }
		if (detail2 && detail2.content) {
			setDetail2ContentHtml(stringHtmlInsetAdDomForDetail(detail2.content, detail2.imgs));
		}
		if (detail3 && detail3.content) {
			setDetail3ContentHtml(stringHtmlInsetAdDomForDetail(detail3.content, detail3.imgs));
		}
	}, [ detail2, detail3])
	const replacer = (reg: string, p1: string) => {
		return `<iframe width="100%" height="315px" src="https://www.youtube.com/embed/${p1}" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe/>`;
	}
	function stringHtmlInsetAdDomForDetail(stringHtml: string, imgs?: string[]) {
		const parser = new DOMParser();
		const doc = parser.parseFromString(stringHtml, 'text/html');
		// let pElements: any = [];
		// pElements = doc.querySelectorAll('p');
		// if (imgs && imgs.length) {
		// 	const w = document.documentElement.clientWidth;
		// 	const useWebp = getBrowser() !== 'safari';
		// 	const suffix = useWebp ? '.webp' : '.jpeg';
		// 	imgs.forEach((url, index) => {
		// 		const targetP = pElements[index * 1];
		// 		if (targetP) {
		// 			const img = doc.createElement('img');
		// 			img.src = `${imgDomain}/image/${w * 1.5}*450/${url}${suffix}?type=news_icon`;
		// 			img.alt = `image-${index}`;
		// 			img.loading = 'lazy';
		// 			targetP.insertAdjacentElement('afterend', img);
		// 		}
		// 	});
		// }
		let innerHtml = doc.documentElement.querySelector('body').innerHTML;
		innerHtml = innerHtml.replace(PATTERN, replacer);
		innerHtml = innerHtml.replace(REG_SEARCH_TAG, '');
		innerHtml = innerHtml.replace(REG_CONTENT_PAGINATION, '');
		return innerHtml;
	}
	function renderBottom() {
		const list = seoCategoryListItemData.slice(15)
		//分成每四个一组，每组进行渲染
		const listData = [];
		for (let i = 0; i < list.length; i += 4) {
			listData.push(list.slice(i, i + 4));
		}
		return (
			<>
				{
					listData.map((item, index) => {
						return (
							<div className={styles["list-mid"]}>
								<IndexSwiper creativeId={creativeId} widgetId={widgetId} isShow={false} lang={lang} categoryList={item} imgDomain={imgDomain} />
							</div>
						)
					})

				}
			</>
		)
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

	return (
		<section className={styles['list-pc-wrap']}>
			<HeaderPc logo={theme.logo} seoEnvMap={seoEnvMap} searchResult={""} seoCategoryListData={seoCategoryListData} ActiveCategory={seoCategory} />
			<div className={styles["page-wrap"]}>
				{
					seoCategoryListItemData.length > 0 ?
						(
							<div className={styles["list-mid"]}>
								<IndexSwiper creativeId={creativeId} widgetId={widgetId} isShow={false} lang={lang} categoryList={seoCategoryListItemData.slice(0, seoCategoryListItemData.length > 4 ? 4 : seoCategoryListItemData.length)} imgDomain={imgDomain} />
							</div>
						) : null
				}
				{
					seoDetailsData && seoCategoryListItemData.length > 4 && detail1ContentHtml && (
						<LinkOrA className={styles["list-wrap"]} path={`/${lang}/${seoCategoryListItemData[4].path || seoCategoryListItemData[4].id}`}>
							<div className={styles["content-left-warp"]}>
								{
									showTime && (
										<div className={styles["time"]}>
											{getFormattedDateTwo(seoCategoryListItemData[4].published_time)}
										</div>
									)
								}

								<h1 className={styles["title"]}>
									{seoCategoryListItemData[4].title}
								</h1>
								
								{renderDetailImg(seoDetailsData.imgs, 'swiper_list1')}
								<div className={styles["content-text"]} dangerouslySetInnerHTML={{ __html:  detail1ContentHtml }} />
							</div>
						</LinkOrA>
					)
				}
				{
					seoCategoryListItemData.length > 5 ?
						(
							<div className={styles["list-mid"]}>
								<IndexSwiper creativeId={creativeId} widgetId={widgetId} isShow={false} lang={lang} categoryList={seoCategoryListItemData.slice(5, seoCategoryListItemData.length > 9 ? 9 : seoCategoryListItemData.length)} imgDomain={imgDomain} />
							</div>
						) : null
				}
				{
					detail2 && seoCategoryListItemData.length > 9 && (
						<LinkOrA className={styles["list-wrap"]} path={`/${lang}/${seoCategoryListItemData[9].path || seoCategoryListItemData[9].id}`}>
							<div className={styles["content-left-warp"]}>
								{
									showTime && (
										<div className={styles["time"]}>
											{getFormattedDateTwo(seoCategoryListItemData[9].published_time)}
										</div>
									)
								}

								<h1 className={styles["title"]}>
									{seoCategoryListItemData[9].title}
								</h1>
								{renderDetailImg(detail2.imgs, 'swiper_list2')}
								<div className={styles["content-text"]} dangerouslySetInnerHTML={{ __html: detail2.content }} />
							</div>
						</LinkOrA>
					)
				}
				{
					seoCategoryListItemData.length > 10 ?
						(
							<div className={styles["list-mid"]}>
								<IndexSwiper creativeId={creativeId} widgetId={widgetId} isShow={false} lang={lang} categoryList={seoCategoryListItemData.slice(10, seoCategoryListItemData.length > 14 ? 14 : seoCategoryListItemData.length)} imgDomain={imgDomain} />
							</div>
						) : null
				}

				{
					detail3 && seoCategoryListItemData.length > 14 && (
						<LinkOrA className={styles["list-wrap"]} path={`/${lang}/${seoCategoryListItemData[14].path || seoCategoryListItemData[14].id}`}>
							<div className={styles["content-left-warp"]}>
								{
									showTime && (
										<div className={styles["time"]}>
											{getFormattedDateTwo(seoCategoryListItemData[14].published_time)}
										</div>
									)
								}

								<h1 className={styles["title"]}>
									{seoCategoryListItemData[14].title}
								</h1>
								{ renderDetailImg(detail3.imgs, 'swiper_list3') }

								<div className={styles["content-text"]} dangerouslySetInnerHTML={{ __html: detail3.content }} />
							</div>
						</LinkOrA>
					)
				}
				{
					seoCategoryListItemData.length > 15 && renderBottom()
				}

			</div>
		</section>
	);
}
