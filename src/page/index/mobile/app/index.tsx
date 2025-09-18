import { useRef, useState, useEffect, useCallback } from "preact/hooks";
import { HeaderMobile, LinkOrA } from '@components';
import styles from './style.less';
import { IEnvMap } from 'src/type';
import LazyImage from '@components/lazy-img';
import { getScaleImgSrc } from '@utils';
import Scroll from './Scroll';
import ContentOne from "./ContentOne";
import ContentTwo from "./ContentTwo";
import LikeList from "./LikeList";
import { appendCreativeIdToHref } from "@utils";
import { getLocale } from "@utils/locales";
import { ICategory, ICategoryList, IContent } from "@types";

interface IProps {
	seoActiveCategory: string;
	seoEnvMap: IEnvMap;
	seoCategoryListData: Array<ICategory>;
	seoCategoryDataList: Array<ICategoryList>;
	seoNewList: Array<IContent>;
}
export default function App(props: IProps) {
	const { seoActiveCategory, seoEnvMap, seoCategoryListData, seoCategoryDataList, seoNewList } = props;
	const showTime = seoEnvMap && seoEnvMap.timeEnable && seoEnvMap.timeEnable.enable === false ? false : true;
	const { imgDomain, lang, creativeId, widgetId } = seoEnvMap;
	// console.log(widgetId, 'widgetId');
	const scrollRef = useRef<HTMLDivElement>(null);
	// const [canScrollLeft, setCanScrollLeft] = useState(false);
	// const [canScrollRight, setCanScrollRight] = useState(false);
	const [name, setName] = useState('News');
	const [currentIndex, setCurrentIndex] = useState(0);
	const timerRef = useRef<NodeJS.Timeout | null>(null);
	const [isVisible, setIsVisible] = useState(false);
	const indexTopRef = useRef<HTMLDivElement>(null);
	const topFiveItems = seoNewList.slice(0, 5); // 
	const [direction, setDirection] = useState<"forward" | "backward">("forward");

	const handleArrowClick = (dir: "left" | "right") => {
		setCurrentIndex(prev => {
			if (dir === "left") {
				setDirection("backward");
				return prev > 0 ? prev - 1 : prev;
			} else {
				setDirection("forward");
				return prev < 4 ? prev + 1 : prev;
			}
		});
		if (timerRef.current) clearInterval(timerRef.current);
		// resetAutoPlay();
	};
	// useEffect(() => {
	// 	if (!isVisible) return;
	// 	const timer = setInterval(() => {
	// 		// console.log(111);

	// 		setCurrentIndex(prev => prev >= 4 ? 0 : prev + 1);
	// 	}, 3000);
	// 	return () => {
	// 		if (timerRef.current) clearInterval(timerRef.current);
	// 		timerRef.current = null;
	// 	};
	// }, [isVisible])
	useEffect(() => {
		if (!isVisible) return;

		timerRef.current = setInterval(() => {
			setCurrentIndex((prev) => {
				if (direction === "forward") {
					if (prev >= 4) {
						setDirection("backward");
						return 3;
					}
					return prev + 1;
				} else {
					if (prev <= 0) {
						setDirection("forward");
						return 1;
					}
					return prev - 1;
				}
			});
		}, 3000);

		return () => {
			if (timerRef.current) clearInterval(timerRef.current);
			timerRef.current = null;
		};
	}, [isVisible, direction]);

	const currentItem = seoNewList[currentIndex];
	const canleft = currentIndex > 0;
	const canright = currentIndex < 4;
	useEffect(() => {
		if (seoCategoryListData.length && currentItem) {
			const isName = seoCategoryListData.find((item) => item.id === Number(currentItem.category?.[0]));
			if (isName) setName(isName.name);
		}
	}, [currentIndex, seoCategoryListData, currentItem]);
	// Intersection Observer 监听可视区域
	useEffect(() => {
		const observer = new window.IntersectionObserver(
			(entries) => {
				if (entries[0].isIntersecting) {
					setIsVisible(true);
				} else {
					setIsVisible(false);
				}
			},
			{ threshold: 0.1 }
		);
		if (indexTopRef.current) {
			observer.observe(indexTopRef.current);
		}
		return () => {
			if (indexTopRef.current) observer.unobserve(indexTopRef.current);
		};
	}, []);


	return (
		<section className={styles["index-wrap-mobile"]}>
			<HeaderMobile seoEnvMap={seoEnvMap} useMenu={true} seoCategoryListData={seoCategoryListData} seoActiveCategory={""} />
			<div className={styles["index-card"]}>
				{/* {currentItem && (
					<div className={styles["index-top"]} ref={indexTopRef}>
						<LazyImage src={getScaleImgSrc(currentItem, imgDomain, "585*466")} alt={currentItem.title} />
						<div className={styles["top-show"]}>
							<div className={styles["show-content"]}>
								<div className={styles["txt-content"]}>
									<div className={styles["category"]}>{name}</div>
									<div className={styles["title"]}>{currentItem.title}</div>
								</div>
								<LinkOrA className={styles["read-more"]} path={appendCreativeIdToHref(`/${lang}/${currentItem.id || currentItem.path}`, creativeId, widgetId)}>{getLocale(lang, 'read_more')}</LinkOrA>
							</div>
						</div>
					</div>
				)} */}
				{/* <div className={styles["slider-container"]}>
					<div
						className={styles["slider-wrapper"]}
						style={{ transform: `translateX(-${currentIndex * 100}%)` }}
					>
						{seoNewList.map((item, index) => (
							<div key={index} className={styles["slider-item"]}>
								<div className={styles["index-top"]} ref={indexTopRef}>
									<LazyImage src={getScaleImgSrc(item, imgDomain, "585 * 466")} alt={item.title} />
									<div className={styles["top-show"]}>
										<div className={styles["show-content"]}>
											<div className={styles["txt-content"]}>
												<div className={styles["category"]}>{name}</div>
												<div className={styles["title"]}>{item.title}</div>
											</div>
											<LinkOrA className={styles["read-more"]} path={appendCreativeIdToHref(`/${lang}/${item.id || item.path}`, creativeId, widgetId)}>
												{getLocale(lang, 'read_more')}
											</LinkOrA>
										</div>
									</div>
								</div>
							</div>
						))}
					</div>
				</div> */}
				<div className={styles["slider-container"]} ref={indexTopRef}>
					<div
						className={styles["slider-wrapper"]}
						style={{ transform: `translateX(-${currentIndex * 100}%)` }}
					>
						{topFiveItems.map((item, index) => {
							const category = seoCategoryListData.find(cat => cat.id === Number(item.category?.[0]));
							return (
								<div key={item.id} className={styles["slider-item"]}>
									<div className={styles["index-top"]}>
										<LazyImage src={getScaleImgSrc(item, imgDomain, "585*466")} alt={item.title} />
										<div className={styles["top-show"]}>
											<div className={styles["show-content"]}>
												<div className={styles["txt-content"]}>
													<div className={styles["category"]}>{category?.name || ''}</div>
													<div className={styles["title"]}>{item.title}</div>
												</div>
												<LinkOrA className={styles["read-more"]} path={appendCreativeIdToHref(`/${lang}/${item.id || item.path}`, creativeId, widgetId)}>
													{getLocale(lang, 'read_more')}
												</LinkOrA>
											</div>
										</div>
									</div>
								</div>
							);
						})}
					</div>
				</div>

				<div className={styles["arrow"]}>
					<svg onClick={canleft ? () => handleArrowClick("left") : undefined} style={{ cursor: canleft ? "pointer" : "not-allowed" }} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
						<path d="M10 16L6 12M6 12L10 8M6 12H18" stroke="black" strokeOpacity={canleft ? 1 : 0.4} stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" />
					</svg>
					<svg onClick={canright ? () => handleArrowClick("right") : undefined} style={{ cursor: canright ? "pointer" : "not-allowed" }} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
						<path d="M14 16L18 12M18 12L14 8M18 12H6" stroke="black" strokeOpacity={canright ? 1 : 0.4} stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" />
					</svg>
				</div>
				<div className={styles["scroll-wrap"]} ref={scrollRef} style={{ overflowX: "auto", whiteSpace: "nowrap" }}>
					{
						seoNewList.length >= 1 && seoNewList.slice(5).map((item, index, arr) => {
							const isLast = index === arr.length - 1;
							return (
								<div key={index} className={styles["scroll-item-wrap"]}>
									<Scroll widgetId={widgetId} creativeId={creativeId} item={item} lang={lang} />
									{!isLast && (
										<svg
											xmlns="http://www.w3.org/2000/svg"
											width="2"
											height="58"
											viewBox="0 0 2 58"
											fill="none"
											className={styles["scroll-divider"]}
										>
											<path d="M1 0V57.5" stroke="#E1E1E1" strokeWidth="0.5" />
										</svg>
									)}
								</div>
							);
						})
					}
				</div>
				{
					seoCategoryDataList.length > 0 && seoCategoryDataList[0]?.listData.length > 0 && (
						<div className={styles["category-show"]}>
							<div className={styles["category-title"]}>{seoCategoryDataList[0].category_name}</div>
							<div className={styles["category-card"]}>
								{
									seoCategoryDataList[0].listData.slice(0, seoCategoryDataList[0].listData.length >= 5 ? 5 : seoCategoryDataList[0].listData.length).map((item, index) => {
										return <ContentOne content={item} category={seoCategoryDataList[0].category_name} imgDomain={imgDomain} creativeId={creativeId} seoEnvMap={seoEnvMap} />
									})
								}
							</div>

						</div>
					)
				}
				{
					seoCategoryDataList.length > 1 && seoCategoryDataList[1]?.listData.length > 0 && (
						<div className={styles["category-show-t"]}>
							<div className={styles["category-title"]}>{seoCategoryDataList[1].category_name}</div>
							<div className={styles["category-card"]}>
								{
									seoCategoryDataList[1].listData.slice(0, seoCategoryDataList[1].listData.length >= 5 ? 5 : seoCategoryDataList[1].listData.length).map((item, index) => {
										return <ContentTwo content={item} category={seoCategoryDataList[1].category_name} imgDomain={imgDomain} creativeId={creativeId} seoEnvMap={seoEnvMap} />
									})
								}
							</div>

						</div>
					)
				}

				{
					seoCategoryListData.length > 0 && (

						<div className={styles["category-list"]}>
							{
								seoCategoryListData.map((item, index) => {
									return (
										<LinkOrA path={appendCreativeIdToHref(`/${lang}/list/${item.name}`, creativeId, widgetId)} className={styles["category-item"]}>{item.name}</LinkOrA>
									)
								})
							}
						</div>
					)}

				{
					seoCategoryDataList.length > 2 && seoCategoryDataList[2]?.listData.length > 0 && (

						<div className={styles["like"]}>
							<div className={styles["like-title"]}>{getLocale(lang, 'you_may_like')}</div>
							{
								seoCategoryDataList[2].listData.length > 0 && <LikeList widgetId={widgetId} category={seoCategoryDataList[2].category_name} list={seoCategoryDataList[2].listData} imgDomain={imgDomain} creativeId={creativeId} lang={lang} showTime={showTime} />
							}
						</div>

					)
				}

			</div>
		</section>
	);
}
