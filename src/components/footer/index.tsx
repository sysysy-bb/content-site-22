import { IEnvMap } from '@types';
import styles from './style.less';
import { appendCreativeIdToHref } from '@utils';

interface IProps {
	seoEnvMap: IEnvMap
}

export default function Footer(props: IProps) {
	const { seoEnvMap: { creativeId, widgetId } } = props
	return (
		<div className={styles['footer']}>
			<div className={styles['footer-warp']}>
				<a href={appendCreativeIdToHref('/privacy-policy', creativeId, widgetId)}> Privacy Policy </a>
				<a href={appendCreativeIdToHref('/contact-me', creativeId, widgetId)}> Contact Me </a>
			</div>
		</div>
	)
}
