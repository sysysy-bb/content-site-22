
import { useState, useEffect } from 'preact/hooks';
import styles from './style.less';
import { ICategory, ICategoryList, IEnvMap } from '@types';
import HeaderPc from '@components/header-pc';
import { IndexSwiper } from '@components';

interface IProps {
	seoEnvMap: IEnvMap;
	seoActiveCategory: ICategory;
	seoCategoryListData: Array<ICategory>;
	seoCategoryDataList: Array<ICategoryList>;
}
export default function App(props: IProps) {
	const { seoEnvMap, seoActiveCategory, seoCategoryListData, seoCategoryDataList } = props;
	const { creativeId, theme, isMobile, lang, logo, imgDomain } = seoEnvMap;

	return (
		<section className={styles['index-wrap-pc']}>
			<HeaderPc logo={theme.logo} seoEnvMap={seoEnvMap} searchResult={""} seoCategoryListData={seoCategoryListData} ActiveCategory={""} />
			<div className={styles['index-banner']}>
				<div className={styles['banner-content']}>
					<IndexSwiper isShow={true} lang={lang} categoryName={seoCategoryDataList[0].category_name} categoryList={seoCategoryDataList[0].listData.slice(0, 4)} imgDomain={imgDomain} />
				</div>
			</div>
		</section>
	)
}
