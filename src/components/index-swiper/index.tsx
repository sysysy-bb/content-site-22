import { useState, useEffect, useRef } from 'preact/hooks';
import styles from './style.less';
import indexStyles from "../../page/index/pc/app/style.less"
import { getLocale } from '@utils/locales';
import { IContent } from '@types';
import { LazyImg, LinkOrA } from '@components';
import { appendCreativeIdToHref, getScaleImgSrc } from '@utils';
import cls from 'classnames';


interface IProps {
	isShow: boolean
	lang: string
	categoryName?: string
	categoryList: Array<IContent>
	imgDomain: string
	creativeId: string
	widgetId: string
	isClass?: string
}


export default function IndexSwiper(props: IProps) {
	const { isShow, lang, categoryName, categoryList, imgDomain, widgetId, creativeId, isClass } = props;

	return (
		<div className={cls(styles["four-card"] , isClass?indexStyles[isClass]:"")}>
			{
				isShow && (
					<div className={styles['top']}>
						<div className={styles['top-left']}>{categoryName}</div>
						<LinkOrA className={styles['top-right']} path={appendCreativeIdToHref(`/${lang}/list/${categoryName}`, creativeId, widgetId)}>
							<div className={styles['text']}>{getLocale(lang, "see_more")}</div>
							<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
								<path d="M7.125 3.875L10.625 7.375H3V8.625H10.625L7.125 12.125L8 13L13 8L8 3L7.125 3.875Z" fill="black" />
							</svg>
						</LinkOrA>
					</div>
				)
			}
			<div className={styles['bottom']}>
				{
					categoryList.map(item => {
						return (
							<LinkOrA path={appendCreativeIdToHref(`/${lang}/${item.path ? item.path : item.id}`, creativeId, widgetId)} className={styles['bottom-card']}>
								<div className={styles["card-img"]}>
									<LazyImg src={getScaleImgSrc(item, imgDomain, "274*182")} alt={item.title} />
								</div>
								<div className={styles['card-title']}>{item.title}</div>
							</LinkOrA>
						)
					})
				}
			</div>
		</div>
	)
}
