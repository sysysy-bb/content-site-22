import { useRef, useState, useEffect, useCallback } from "preact/hooks";
import { HeaderMobile } from '@components';
import styles from './style.less';
import { IEnvMap } from 'src/type';
import LazyImage from '@components/lazy-img';
import { getScaleImgSrc } from '@utils';
import Scroll from './Scroll';
interface IProps {
	seoActiveCategory: string;
	seoEnvMap: IEnvMap;
	seoNewsListData: any;
	seoCategoryListData: any;
}
export default function App(props: IProps) {
	const { seoActiveCategory, seoEnvMap, seoNewsListData, seoCategoryListData } = props;
	const showTime = seoEnvMap && seoEnvMap.timeEnable && seoEnvMap.timeEnable.enable === false ? false : true;
	const { imgDomain, lang } = seoEnvMap;
	const scrollRef = useRef<HTMLDivElement>(null);
	const [canScrollLeft, setCanScrollLeft] = useState(false);
	const [canScrollRight, setCanScrollRight] = useState(false);
	const updateArrowStatus = () => {
		const el = scrollRef.current;
		if (!el) return;
		setCanScrollLeft(el.scrollLeft > 0);
		// +1 防止浮点误差
		setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 1);
	};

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
				<div className={styles["index-top"]}>
					<LazyImage src={getScaleImgSrc(seoNewsListData[0], imgDomain, "585*466")} alt={seoNewsListData[0].title} />
					<div className={styles["top-show"]}>
						<div className={styles["show-content"]}>
							<div className={styles["txt-content"]}>
								<div className={styles["category"]}>Nature</div>
								<div className={styles["title"]}>{seoNewsListData[0].title}</div>
							</div>
							<div className={styles["read-more"]}>read more</div>
						</div>
					</div>
				</div>
				<div className={styles["arrow"]}>
					<svg
						onClick={() => canScrollLeft && scrollByWidth("left")}
						style={{ opacity: canScrollLeft ? 1 : 0.3, cursor: canScrollLeft ? "pointer" : "not-allowed" }}
						xmlns="http://www.w3.org/2000/svg"
						width="24" height="24" viewBox="0 0 24 24" fill="none"
					>
						<path d="M10 16L6 12M6 12L10 8M6 12H18"
							stroke="black"
							strokeOpacity="0.4"
							strokeWidth="1.5"
							strokeMiterlimit="10"
							strokeLinecap="round"
							strokeLinejoin="round"
						/>
					</svg>
					<svg
						onClick={() => canScrollRight && scrollByWidth("right")}
						style={{ opacity: canScrollRight ? 1 : 0.3, cursor: canScrollRight ? "pointer" : "not-allowed" }}
						xmlns="http://www.w3.org/2000/svg"
						width="24" height="24" viewBox="0 0 24 24" fill="none"
					>
						<path d="M14 16L18 12M18 12L14 8M18 12H6"
							stroke="black"
							strokeWidth="1.5"
							strokeMiterlimit="10"
							strokeLinecap="round"
							strokeLinejoin="round"
						/>
					</svg>
				</div>
				<div className={styles["scroll-wrap"]} ref={scrollRef} style={{ overflowX: "auto", whiteSpace: "nowrap" }}>
					{
						seoNewsListData.slice(1, 5).map((item, index, arr) => {
							const isLast = index === arr.length - 1;
							return (
								<div key={index} className={styles["scroll-item-wrap"]}>
									<Scroll item={item} lang={lang} />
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
			</div>
		</section>
	);
}
