import { useState, useEffect, useRef } from 'preact/hooks';
import styles from './style.less';
import { getLocale } from '@utils/locales';
import { LazyImg } from '@components';
import { IContent } from '@types';
import { getScaleImgSrc } from '@utils';


interface IProps {
	isTop: boolean
	categoryList: Array<IContent>
	imgDomain: string
	lang: string
}


export default function MoreCategory(props: IProps) {
	const { isTop, categoryList, imgDomain, lang } = props;

	return (
		<div className={styles["more-Category"]}>
			<div className={styles['top']}>
				<div className={styles['top-big']}>
					<div className={styles['big-img']}>
						<LazyImg alt={categoryList[0].title} src={getScaleImgSrc(categoryList[0], imgDomain, "323*176")} />
					</div>
					<div className={styles['big-right']}>
						<div className={styles['right-top']}>{categoryList[0].title}</div>
						<div className={styles['right-bottom']}>{getLocale(lang, "learn more")}</div>
					</div>
				</div>
				<div className={styles['top-three'], isTop ? styles['top-three1-top'] : ""}>
					
					<div className={styles['three-left']}></div>
					<div className={styles['line']} />
					<div className={styles['three-center']}></div>
					<div className={styles['line']} />
					<div className={styles['three-right']}></div>
				</div>
			</div>
			<div className={styles['center']}></div>
			<div className={styles['bottom']}></div>
		</div>
	)
}
