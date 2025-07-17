import styles from './style.less';
import { getLocale } from '@utils/locales';
import { IContent } from '@types';
import { LazyImg, LinkOrA } from '@components';
import { getFormattedDateTwo, getScaleImgSrc } from '@utils';


interface IProps {
	categoryList: Array<IContent>
	imgDomain: string
	lang: string
	showTime: boolean
}


export default function RedThree(props: IProps) {
	const { categoryList, imgDomain, lang, showTime } = props;

	return (
		<div className={styles['redThree']}>
			{
				categoryList.map(item => {
					return (
						<LinkOrA className={styles['redThree-item']} path={`/${lang}/${item.path || item.id}`}>
							<div className={styles['redThree-img']}>
								<LazyImg alt={item.title} src={getScaleImgSrc(item, imgDomain, "434*239")} />
							</div>
							<div className={styles['redThree-info']}>
								{
									showTime && (
										<div className={styles['info-time']}>{getFormattedDateTwo(item.published_time)}</div>
									)
								}
								<div className={styles['info-title']}>{item.title}</div>
								{
									item.abstract && (
										<div className={styles['info-desc']}>{item.abstract}</div>
									)
								}
								<div className={styles['right-bottom']}>
									<div className={styles['more']}>
										{getLocale(lang, "learn more")}
									</div>
								</div>
							</div>
						</LinkOrA>
					)
				})
			}
		</div>
	)
}
