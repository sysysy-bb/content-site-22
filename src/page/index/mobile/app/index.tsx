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
	const [canScrollLeft, setCanScrollLeft] = useState(false);
	const [canScrollRight, setCanScrollRight] = useState(false);
	const [name, setName] = useState('News');
	const updateArrowStatus = () => {
		const el = scrollRef.current;
		if (!el) return;
		setCanScrollLeft(el.scrollLeft > 0);
		// +1 防止浮点误差
		setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 1);
	};
	useEffect(() => {
		let isName = seoCategoryListData.find((item) => {
			return item.id === Number(seoNewList[0].category[0])
		})
		if (isName) {
			setName(isName.name)
		}
	})

	useEffect(() => {
		updateArrowStatus();
		const el = scrollRef.current;
		if (!el) return;
		el.addEventListener("scroll", updateArrowStatus, { passive: true });
		return () => el.removeEventListener("scroll", updateArrowStatus);
	}, []);

	// 点击箭头滚动
	const scrollByWidth = (dir: "left" | "right") => {
		const el = scrollRef.current;
		if (!el) return;
		const delta = (dir === "left" ? -1 : 1) * el.clientWidth * 0.8;
		el.scrollBy({ left: delta, behavior: "smooth" });
	};

	return (
		<section className={styles["index-wrap-mobile"]}>
			<HeaderMobile seoEnvMap={seoEnvMap} useMenu={true} seoCategoryListData={seoCategoryListData} seoActiveCategory={""} />
			<div className={styles["index-card"]}>
				{seoNewList[0] && (
					<div className={styles["index-top"]}>
						<LazyImage src={getScaleImgSrc(seoNewList[0], imgDomain, "585*466")} alt={seoNewList[0].title} />
						<div className={styles["top-show"]}>
							<div className={styles["show-content"]}>
								<div className={styles["txt-content"]}>
									<div className={styles["category"]}>{name}</div>
									<div className={styles["title"]}>{seoNewList[0].title}</div>
								</div>
								<LinkOrA className={styles["read-more"]} path={appendCreativeIdToHref(`/${lang}/${seoNewList[0].id || seoNewList[0].path}`, creativeId, widgetId)}>{getLocale(lang, 'read_more')}</LinkOrA>
							</div>
						</div>
					</div>
				)}
				<div className={styles["arrow"]}>
					<svg
						onClick={() => canScrollLeft && scrollByWidth("left")}
						style={{ opacity: canScrollLeft ? 1 : 0.4, cursor: canScrollLeft ? "pointer" : "not-allowed" }}
						xmlns="http://www.w3.org/2000/svg"
						width="24" height="24" viewBox="0 0 24 24" fill="none"
					>
						<path
							d="M10 16L6 12M6 12L10 8M6 12H18"
							stroke="black"
							strokeOpacity={canScrollLeft ? 1 : 0.4}
							strokeWidth="1.5"
							strokeMiterlimit="10"
							strokeLinecap="round"
							strokeLinejoin="round"
						/>
					</svg>
					<svg
						onClick={() => canScrollRight && scrollByWidth("right")}
						style={{ opacity: canScrollRight ? 1 : 0.4, cursor: canScrollRight ? "pointer" : "not-allowed" }}
						xmlns="http://www.w3.org/2000/svg"
						width="24" height="24" viewBox="0 0 24 24" fill="none"
					>
						<path
							d="M14 16L18 12M18 12L14 8M18 12H6"
							stroke="black"
							strokeOpacity={canScrollRight ? 1 : 0.4}
							strokeWidth="1.5"
							strokeMiterlimit="10"
							strokeLinecap="round"
							strokeLinejoin="round"
						/>
					</svg>
				</div>
				<div className={styles["scroll-wrap"]} ref={scrollRef} style={{ overflowX: "auto", whiteSpace: "nowrap" }}>
					{
						seoNewList.length >= 1 && seoNewList.slice(1).map((item, index, arr) => {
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
