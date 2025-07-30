
import { useState, useEffect } from 'preact/hooks';
import styles from './style.less';
import { ICategory, ICategoryList, IContent, IEnvMap } from '@types';
import HeaderPc from '@components/header-pc';
import { IndexSwiper, LazyImg, LinkOrA, Swiper } from '@components';
import MoreCategory from './moreCategory';
import MoreCategoryList from './moreCategoryList';
import RedThree from './redThree';
import { appendCreativeIdToHref, getBrowser, getFormattedDateTwo, getScaleImgSrc } from '@utils';
import MoreCategoryTop from './moreCategoryTop';
import { getLocale } from '@utils/locales';
import { details } from '@stores';
import { PATTERN, REG_CONTENT_PAGINATION, REG_SEARCH_TAG } from '@constants';
import cls from 'classnames';

interface IProps {
	seoEnvMap: IEnvMap;
	seoCategoryListData: Array<ICategory>;
	seoCategoryDataList: Array<ICategoryList>;
	seoNewList: Array<IContent>,
}
export default function App(props: IProps) {
	const { seoEnvMap, seoCategoryListData, seoCategoryDataList, seoNewList } = props;
	const { creativeId, theme, isMobile, lang, logo, imgDomain, timeEnable, widgetId } = seoEnvMap;
	const showTime = timeEnable && timeEnable.enable === false ? false : true;
	const [detail1ContentHtml, setDetail1ContentHtml] = useState('');
	const [detail1, setDetail1] = useState<IContent>();
	const [detail2ContentHtml, setDetail2ContentHtml] = useState('');
	const [detail2, setDetail2] = useState<IContent>();
	const [detail3ContentHtml, setDetail3ContentHtml] = useState('');
	const [detail3, setDetail3] = useState<IContent>();

	useEffect(() => {
		if (seoCategoryDataList.length > 7) {
			if (seoCategoryDataList[7].listData[4]) {
				details(seoCategoryDataList[7].listData[4].path, seoEnvMap.siteId).then((res: any) => {
					setDetail1(res.data.data);
				})
			}
			if (seoCategoryDataList[7].listData[5]) {
				details(seoCategoryDataList[7].listData[5].path, seoEnvMap.siteId).then((res: any) => {
					setDetail2(res.data.data);
				})
			}
			if (seoCategoryDataList[7].listData[6]) {
				details(seoCategoryDataList[7].listData[6].path, seoEnvMap.siteId).then((res: any) => {
					setDetail3(res.data.data);
				})
			}
		}

	}, [])

	useEffect(() => {
		if (seoCategoryDataList.length > 7) {
			if (detail1 && detail1.content) {
				setDetail1ContentHtml(stringHtmlInsetAdDomForDetail(detail1.content));
			}
			if (detail2 && detail2.content) {
				setDetail2ContentHtml(stringHtmlInsetAdDomForDetail(detail2.content));
			}
			if (detail3 && detail3.content) {
				setDetail3ContentHtml(stringHtmlInsetAdDomForDetail(detail3.content));
			}
		}
	}, [detail1, detail2, detail3])

	const replacer = (reg: string, p1: string) => {
		return `<iframe width="100%" height="315px" src="https://www.youtube.com/embed/${p1}" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe/>`;
	}

	function stringHtmlInsetAdDomForDetail(stringHtml: string) {
		const parser = new DOMParser();
		const doc = parser.parseFromString(stringHtml, 'text/html');
		let innerHtml = doc.documentElement.querySelector('body').innerHTML;
		innerHtml = innerHtml.replace(PATTERN, replacer);
		innerHtml = innerHtml.replace(REG_SEARCH_TAG, '');
		innerHtml = innerHtml.replace(REG_CONTENT_PAGINATION, '');
		return innerHtml;
	}


	// const renderImg = (imgArr) => {
	// 	const w = document.documentElement.clientWidth;

	// 	const useWebp = getBrowser() !== 'safari';
	// 	const suffix = useWebp ? '.webp' : '.jpeg';
	// 	const _imgs = imgArr.map(item => `${imgDomain}/image/${w * 1.5}*450/${item}${suffix}?type=news_icon`);
	// 	if (_imgs.length) {
	// 		if (_imgs.length === 1) {
	// 			return (
	// 				<div className={styles["carousel"]}>
	// 					<img src={_imgs[0]} alt="" />
	// 				</div>

	// 			)
	// 		}
	// 		if (_imgs.length > 1) {
	// 			return (
	// 				<div className={styles["carousel"]}>
	// 					<Swiper swiperName="swiper_1" swiperList={_imgs} swiperHeight={563} swipeWidth={1114} swiperGap={0} />
	// 				</div>
	// 			)
	// 		}
	// 	} else {
	// 		return null
	// 	}
	// }
	const renderImg = (imgArr?: string[]) => {
		if (!Array.isArray(imgArr) || imgArr.length === 0) {
			return null;
		}
		const w = document.documentElement.clientWidth;
		const useWebp = getBrowser() !== 'safari';
		const suffix = useWebp ? '.webp' : '.jpeg';
		const _imgs = imgArr.map(item => `${imgDomain}/image/${w * 1.5}*450/${item}${suffix}?type=news_icon`);
		if (_imgs.length === 1) {
			return (
				<div className={styles["carousel"]}>
					<img src={_imgs[0]} alt="" />
				</div>
			)
		}
		if (_imgs.length > 1) {
			return (
				<div className={styles["carousel"]}>
					<Swiper swiperName="swiper_1" swiperList={_imgs} swiperHeight={563} swipeWidth={1114} swiperGap={0} />
				</div>
			)
		}
		return null;
	}
	return (
		<section className={styles['index-wrap-pc']}>
			<HeaderPc logo={theme.logo} seoEnvMap={seoEnvMap} searchResult={""} seoCategoryListData={seoCategoryListData} ActiveCategory={""} />
			<div className={styles['index-banner']}>
				<div className={styles['banner-content']}>
					<div className={styles['content-more']} style={{ borderRight: 'none' }}>
						{
							seoNewList && seoNewList.length > 0 && (
								<div className={styles['content-top-swiper']}>
									<LinkOrA className={styles['top']} path={appendCreativeIdToHref(`/${lang}/${seoNewList[0].path || seoNewList[0].id}`, creativeId, widgetId)}>
										<div className={styles['top-img']}>
											<LazyImg alt={seoNewList[0].title} src={getScaleImgSrc(seoNewList[0], imgDomain, "440*239")} />
										</div>
										<div className={styles['right']}>
											<div className={styles['title']}>{seoNewList[0].title}</div>
											{
												seoNewList[0].abstract && (
													<div className={styles['desc']}>{seoNewList[0].abstract}</div>
												)
											}
										</div>
									</LinkOrA>
									{
										seoNewList.length > 1 && (
											<div className={styles['centenr']}>
												{
													seoNewList.slice(1, seoNewList.length > 4 ? 4 : seoNewList.length).map((item, index) => {
														return (
															<>
																<LinkOrA path={appendCreativeIdToHref(`/${lang}/${item.path || item.id}`, creativeId, widgetId)} className={styles['center-title']}>{item.title}</LinkOrA>
																{
																	index !== seoNewList.slice(1, seoNewList.length > 4 ? 4 : seoNewList.length).length - 1 && (
																		<div className={styles['line']} />
																	)
																}
															</>
														)
													})
												}
											</div>
										)
									}
									{
										seoNewList.length > 4 && (
											<div className={styles['bottom']}>
												<MoreCategoryTop lang={lang} isTop={false} categoryList={seoNewList.slice(4)} imgDomain={imgDomain} creativeId={creativeId} widgetId={widgetId} />
											</div>
										)
									}

								</div>
							)
						}
						{
							seoCategoryDataList && seoCategoryDataList.length > 0 && (
								<div className={styles['banner-swiper']}>
									<MoreCategory isIndexTop={true} creativeId={creativeId} widgetId={widgetId} showTime={showTime} lang={lang} isTop={false} categoryName={seoCategoryDataList[0].category_name} categoryList={seoCategoryDataList[0].listData} imgDomain={imgDomain} />
								</div>
							)
						}

					</div>


					<div className={styles['banner-right']} style={{ borderLeft: '0.5px solid #CCC' }}>
						<div className={styles['right-top']}>
							<div className={styles['top-title']}>{getLocale(lang, "latest news")}</div>
							{
								seoNewList && seoNewList.length > 5 && (
									<div className={styles['top-list']}>
										{
											seoNewList.slice(5).map(item => {
												return (
													<LinkOrA path={appendCreativeIdToHref(`/${lang}/${item.path || item.id}`, creativeId, widgetId)} className={styles['top-item']}>
														<div className={styles['img']}>
															<LazyImg alt={item.title} src={getScaleImgSrc(item, imgDomain, "357*202")} />
														</div>
														<div className={styles['title']}>{item.title}</div>
														{
															showTime && (
																<div className={styles['right-item-time']}>{getFormattedDateTwo(item.published_time)}</div>
															)
														}
													</LinkOrA>
												)
											})
										}
									</div>
								)
							}

						</div>
						{
							seoCategoryListData && seoCategoryListData.length > 0 && (
								<div className={styles['right-category']}>
									{
										seoCategoryListData.map(item => {
											let aHref = `/${lang}/list/${item.name}`;
											return (
												<LinkOrA path={appendCreativeIdToHref(
													aHref,
													creativeId,
													widgetId
												)} className={styles["header-nav-item"]}>
													{item.name}
												</LinkOrA>)
										})
									}
								</div>
							)
						}

						{
							seoCategoryDataList[1] && seoCategoryDataList[1]?.listData && seoCategoryDataList[1]?.listData.length > 0 && (
								<MoreCategoryList creativeId={creativeId} widgetId={widgetId} showTime={showTime} lang={lang} categoryName={seoCategoryDataList[1].category_name} categoryList={seoCategoryDataList[1].listData.slice(0, seoCategoryDataList[1].listData.length > 4 ? 4 : seoCategoryDataList[1].listData.length)} imgDomain={imgDomain} />
							)
						}
					</div>
				</div>

				{
					seoCategoryDataList[2] && seoCategoryDataList[2]?.listData.length > 0 && (
						<IndexSwiper creativeId={creativeId} widgetId={widgetId} isShow={true} lang={lang} categoryName={seoCategoryDataList[2].category_name} categoryList={seoCategoryDataList[2].listData.slice(0, seoCategoryDataList[2].listData.length > 4 ? 4 : seoCategoryDataList[2].listData.length)} imgDomain={imgDomain} />
					)
				}
				{
					seoCategoryDataList[3] && seoCategoryDataList[3]?.listData.length > 4 && (
						<RedThree creativeId={creativeId} widgetId={widgetId} showTime={showTime} lang={lang} categoryList={seoCategoryDataList[3].listData.slice(4, seoCategoryDataList[3].listData.length > 7 ? 7 : seoCategoryDataList[3].listData.length)} imgDomain={imgDomain} />
					)
				}
				{
					seoCategoryDataList[4] && seoCategoryDataList[4]?.listData.length > 0 && (
						<IndexSwiper creativeId={creativeId} widgetId={widgetId} isShow={true} lang={lang} categoryName={seoCategoryDataList[4].category_name} categoryList={seoCategoryDataList[4].listData.slice(0, seoCategoryDataList[4].listData.length > 4 ? 4 : seoCategoryDataList[4].listData.length)} imgDomain={imgDomain} />
					)
				}

				{
					seoCategoryDataList[4]?.listData.length > 4 && (
						<div className={styles['banner-content']}>
							<div className={styles['content-more']}>
								{
									seoCategoryDataList[4] && seoCategoryDataList[4]?.listData.length > 0 && (
										<div className={styles['content-top-swiper']}>
											{
												seoCategoryDataList[4]?.listData.length > 4 && (
													<div className={styles['bottom']}>
														<MoreCategoryTop lang={lang} isTop={true} categoryList={seoCategoryDataList[4].listData.slice(4)} imgDomain={imgDomain} creativeId={creativeId} widgetId={widgetId} />
													</div>
												)
											}

										</div>
									)
								}
								{
									seoCategoryDataList[6] && seoCategoryDataList[6]?.listData.length > 0 && (
										<div className={styles['banner-swiper']}>
											<MoreCategory isIndexTop={true} creativeId={creativeId} widgetId={widgetId} showTime={showTime} lang={lang} isTop={false} categoryName={seoCategoryDataList[6].category_name} categoryList={seoCategoryDataList[6].listData} imgDomain={imgDomain} />
										</div>
									)
								}

							</div>

							<div className={styles['banner-right']}>

								{
									seoCategoryDataList[5] && seoCategoryDataList[5]?.listData && seoCategoryDataList[5]?.listData.length > 0 && (
										<MoreCategoryList creativeId={creativeId} widgetId={widgetId} showTime={showTime} lang={lang} categoryName={seoCategoryDataList[5].category_name} categoryList={seoCategoryDataList[5].listData.slice(0, seoCategoryDataList[5].listData.length > 12 ? 12 : seoCategoryDataList[5].listData.length)} imgDomain={imgDomain} />
									)
								}
							</div>
						</div>
					)
				}

				{
					seoCategoryDataList[7] && seoCategoryDataList[7]?.listData.length > 0 && (
						<div className={styles['bottom-content']}>
							<IndexSwiper isClass={"bottom-swiper"} creativeId={creativeId} widgetId={widgetId} isShow={true} lang={lang} categoryName={seoCategoryDataList[7].category_name} categoryList={seoCategoryDataList[7].listData.slice(0, seoCategoryDataList[7].listData.length > 4 ? 4 : seoCategoryDataList[7].listData.length)} imgDomain={imgDomain} />

							{
								seoCategoryDataList[7]?.listData.length > 4 && detail1 && (
									<LinkOrA className={cls(styles["list-wrap"], styles["list-wrap-first"])} path={`/${lang}/${seoCategoryDataList[7].listData[4].path || seoCategoryDataList[7].listData[4].id}`}>
										<div className={styles["content-left-warp"]}>
											{
												renderImg(detail1?.imgs)
											}
											{
												showTime && (
													<div className={styles["time"]}>
														{getFormattedDateTwo(seoCategoryDataList[7].listData[4].published_time)}
													</div>
												)
											}

											<h1 className={styles["title"]}>
												{seoCategoryDataList[7].listData[4].title}
											</h1>

											<div className={styles["content-text"]} dangerouslySetInnerHTML={{ __html: detail1ContentHtml }} />
										</div>
									</LinkOrA>
								)
							}

							{
								seoCategoryDataList[7]?.listData.length > 5 && detail2 && (
									<LinkOrA className={styles["list-wrap"]} path={`/${lang}/${seoCategoryDataList[7].listData[5].path || seoCategoryDataList[7].listData[5].id}`}>
										<div className={styles["content-left-warp"]}>
											{
												renderImg(detail2?.imgs)
											}
											{
												showTime && (
													<div className={styles["time"]}>
														{getFormattedDateTwo(seoCategoryDataList[7].listData[5].published_time)}
													</div>
												)
											}

											<h1 className={styles["title"]}>
												{seoCategoryDataList[7].listData[5].title}
											</h1>

											<div className={styles["content-text"]} dangerouslySetInnerHTML={{ __html: detail2ContentHtml }} />
										</div>
									</LinkOrA>
								)
							}


							{
								seoCategoryDataList[7]?.listData.length > 6 && detail3 && (
									<LinkOrA className={styles["list-wrap"]} path={`/${lang}/${seoCategoryDataList[7].listData[6].path || seoCategoryDataList[7].listData[6].id}`}>
										<div className={styles["content-left-warp"]}>
											{
												renderImg(detail3?.imgs)
											}
											{
												showTime && (
													<div className={styles["time"]}>
														{getFormattedDateTwo(seoCategoryDataList[7].listData[6].published_time)}
													</div>
												)
											}

											<h1 className={styles["title"]}>
												{seoCategoryDataList[7].listData[6].title}
											</h1>

											<div className={styles["content-text"]} dangerouslySetInnerHTML={{ __html: detail3ContentHtml }} />
										</div>
									</LinkOrA>
								)
							}

						</div>
					)
				}
			</div>
		</section>
	)
}
