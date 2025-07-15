
import { useState, useEffect } from 'preact/hooks';
import styles from './style.less';
import { ICategory, ICategoryList, IEnvMap } from '@types';
import HeaderPc from '@components/header-pc';

interface  IProps {
	seoEnvMap: IEnvMap;
	seoActiveCategory: ICategory;
	seoCategoryListData: Array<ICategory>;
	seoCategoryDataList: Array<ICategoryList>;
}
export default function App(props: IProps) {
	const { seoEnvMap, seoActiveCategory, seoCategoryListData, seoCategoryDataList } = props;
	const { creativeId, theme, isMobile, lang, logo } = seoEnvMap;

	return (
		<section className={styles['index-wrap-pc']}>
			<HeaderPc logo={theme.logo} seoEnvMap={seoEnvMap} searchResult={""} seoCategoryListData={seoCategoryListData} ActiveCategory={""} />
		</section>
	)
}
