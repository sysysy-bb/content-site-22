import { LazyImg, LinkOrA } from '@components';
import styles from './style.less';
import { getLocale } from '@utils/locales';
import { IContent } from '@types';
import { getFormattedDateTwo, getScaleImgSrc } from '@utils';


interface IProps {
	categoryList: Array<IContent>
	imgDomain: string
	lang: string
	categoryName: string
	showTime: boolean
}


export default function MoreCategoryList(props: IProps) {
	const { categoryList, imgDomain, lang, categoryName, showTime } = props;

	return (
		<div className={styles['list']}>
			<div className={styles['name']}>{categoryName}</div>
			<div className={styles['content']}>
				{
					categoryList.map(item => {
						return (
							<LinkOrA className={styles['item']} path={`/${lang}/${item.path || item.id}`}>
								<div className={styles['item-img']}>
									<LazyImg alt={item.title} src={getScaleImgSrc(item, imgDomain, "90*90")} />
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
			<div className={styles['btn']}>
				<LinkOrA path={`/${lang}/list/${categoryName}`} className={styles['more']}>
					{getLocale(lang, "learn more")}
				</LinkOrA>
			</div>
		</div>
	)
}
