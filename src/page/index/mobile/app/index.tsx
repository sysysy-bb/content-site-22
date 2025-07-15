
import { HeaderMobile } from '@components';
import styles from './style.less';
import { IEnvMap } from 'src/type';
interface IProps {
	seoActiveCategory: string;
	seoEnvMap: IEnvMap;
	seoNewsListData: any;
	seoCategoryListData: any;
}
export default function App(props: IProps) {
	const { seoActiveCategory, seoEnvMap, seoNewsListData, seoCategoryListData } = props;
	const showTime = seoEnvMap && seoEnvMap.timeEnable && seoEnvMap.timeEnable.enable === false ? false : true;


	return (
		<section className={styles["index-wrap-mobile"]}>
			<HeaderMobile seoEnvMap={seoEnvMap} useMenu={true} seoCategoryListData={seoCategoryListData} seoActiveCategory={""} />
			index- mobile
		</section>
	);
}
