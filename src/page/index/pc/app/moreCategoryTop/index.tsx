import { useState, useEffect, useRef } from 'preact/hooks';
import styles from './style.less';
import { getLocale } from '@utils/locales';
import { LazyImg, LinkOrA } from '@components';
import { IContent } from '@types';
import { getFormattedDateTwo, getScaleImgSrc } from '@utils';
import cls from 'classnames';


interface IProps {
	isTop: boolean
	categoryList: Array<IContent>
	imgDomain: string
	lang: string
}


export default function MoreCategoryTop(props: IProps) {
	const { isTop, categoryList, imgDomain, lang } = props;
	const isFour = isTop ? 4 : 1;

	return (
		<div className={cls(styles['top'],!isTop ? styles['top-border']:styles['top-border-none'])}>
			<LinkOrA path={`/${lang}/${categoryList[0].path || categoryList[0].id}`} className={styles['top-big']}>
				<div className={styles['big-img']}>
					<LazyImg alt={categoryList[0].title} src={getScaleImgSrc(categoryList[0], imgDomain, "323*176")} />
				</div>
				<div className={styles['big-right']}>
					<div className={styles['right-top']}>{categoryList[0].title}</div>
					<div className={styles['right-bottom']}>
						<div className={styles['more']}>
							{getLocale(lang, "learn more")}
						</div>
					</div>
				</div>
			</LinkOrA>
			{
				isTop && categoryList.length > 1 && (
					<div className={styles['top-three']}>
						{
							categoryList.slice(1, categoryList.length > isFour ? isFour : categoryList.length).map((item, index) => {
								return (
									<>
										<LinkOrA path={`/${lang}/${item.path || item.id}`} className={styles['three-left']}>{item.title}</LinkOrA>
										{
											index !== (categoryList.length > 4 ? 2 : (categoryList.length - 2)) && (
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
		</div>
	)
}
