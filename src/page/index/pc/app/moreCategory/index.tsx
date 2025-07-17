import styles from './style.less';
import { getLocale } from '@utils/locales';
import { LazyImg, LinkOrA } from '@components';
import { IContent } from '@types';
import { getFormattedDateTwo, getScaleImgSrc } from '@utils';
import cls from 'classnames';
import MoreCategoryTop from '../moreCategoryTop';


interface IProps {
	isTop: boolean
	categoryList: Array<IContent>
	imgDomain: string
	lang: string
	categoryName: string
	showTime: boolean
}


export default function MoreCategory(props: IProps) {
	const { isTop, categoryList, imgDomain, lang, categoryName, showTime } = props;
	const isFour = isTop ? 4 : 1;
	const isEight = isTop ? 8 : 5;
	const isTwelve = isTop ? 12 : 9;
	const isSixTeen = isTop ? 16 : 13;

	return (
		<div className={styles["more-Category"]}>
			<MoreCategoryTop lang={lang} isTop={false} categoryList={categoryList} imgDomain={imgDomain} />
			{
				categoryList.length > isFour && (
					<div className={styles['center']}>
						<div className={styles['center-top']}>
							<div className={styles['top-left']}>{categoryName}</div>
							<LinkOrA className={styles['top-right']} path={`/${lang}/list/${categoryName}`}>
								<div className={styles['text']}>{getLocale(lang, "see_more")}</div>
								<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
									<path d="M7.125 3.875L10.625 7.375H3V8.625H10.625L7.125 12.125L8 13L13 8L8 3L7.125 3.875Z" fill="black" />
								</svg>
							</LinkOrA>
						</div>
						<div className={styles['center-bottom']}>
							<div className={styles['bottom-left']}>
								{
									categoryList.slice(isFour, categoryList.length > isEight ? isEight : categoryList.length).map((item, index) => {
										return (
											<LinkOrA path={`/${lang}/${item.path || item.id}`} className={styles['left-item']}>
												<div className={styles['item-img']}>
													<LazyImg alt={item.title} src={getScaleImgSrc(item, imgDomain, "189*158")} />
												</div>
												<div className={styles['item-right']}>
													<div className={styles['right-title']}>{item.title}</div>
													{
														showTime && (
															<div className={styles['right-time']}>{getFormattedDateTwo(item.published_time)}</div>
														)
													}
												</div>
											</LinkOrA>
										)
									})
								}
							</div>
							{
								categoryList.length > isEight && (
									<div className={styles['bottom-right']}>
										{
											categoryList.slice(isEight, categoryList.length > isTwelve ? isTwelve : categoryList.length).map((item, index) => {
												const isBigImg = index === (categoryList.slice(isEight, categoryList.length > isTwelve ? isTwelve : categoryList.length).length - 2)
												return (
													<LinkOrA path={`/${lang}/${item.path || item.id}`} className={cls(styles['right-item'], isBigImg ? styles['right-item-big'] : "")}>
														<div className={styles['item-img']}>
															<LazyImg alt={item.title} src={getScaleImgSrc(item, imgDomain, isBigImg ? "276*162" : "90*90")} />
														</div>
														<div className={styles['right-item-right']}>
															<div className={styles['right-item-title']}>{item.title}</div>
															{
																showTime && (
																	<div className={styles['right-item-time']}>{getFormattedDateTwo(item.published_time)}</div>
																)
															}
														</div>
													</LinkOrA>
												)
											})
										}
									</div>
								)
							}

						</div>
					</div>
				)
			}
			<MoreCategoryTop lang={lang} isTop={true} categoryList={categoryList.slice(0, 4)} imgDomain={imgDomain} />
		</div>
	)
}
