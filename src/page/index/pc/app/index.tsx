
import { useState, useEffect } from 'preact/hooks';
import styles from './style.less';
import { ICategory, ICategoryList, IEnvMap } from '@types';
import HeaderPc from '@components/header-pc';
import { IndexSwiper } from '@components';
import MoreCategory from './moreCategory';
import MoreCategoryList from './moreCategoryList';
import RedThree from './redThree';

interface IProps {
	seoEnvMap: IEnvMap;
	seoActiveCategory: ICategory;
	seoCategoryListData: Array<ICategory>;
	seoCategoryDataList: Array<ICategoryList>;
}
export default function App(props: IProps) {
	const { seoEnvMap, seoActiveCategory, seoCategoryListData, seoCategoryDataList } = props;
	const { creativeId, theme, isMobile, lang, logo, imgDomain, timeEnable,widgetId } = seoEnvMap;
	const showTime = timeEnable && timeEnable.enable === false ? false : true;


	return (
		<section className={styles['index-wrap-pc']}>
			<HeaderPc logo={theme.logo} seoEnvMap={seoEnvMap} searchResult={""} seoCategoryListData={seoCategoryListData} ActiveCategory={""} />
			<div className={styles['index-banner']}>
				<div className={styles['banner-content']}>
					<IndexSwiper creativeId={creativeId} widgetId={widgetId} isShow={true} lang={lang} categoryName={seoCategoryDataList[0].category_name} categoryList={seoCategoryDataList[0].listData.slice(0, 4)} imgDomain={imgDomain} />
					<div className={styles['banner-content-right']}>
						<MoreCategory creativeId={creativeId} widgetId={widgetId} showTime={showTime} lang={lang} isTop={true} categoryName={seoCategoryDataList[0].category_name} categoryList={seoCategoryDataList[0].listData} imgDomain={imgDomain} />
						<MoreCategoryList creativeId={creativeId} widgetId={widgetId} showTime={showTime} lang={lang} categoryName={seoCategoryDataList[0].category_name} categoryList={seoCategoryDataList[0].listData} imgDomain={imgDomain} />
					</div>
					<RedThree creativeId={creativeId} widgetId={widgetId} showTime={showTime} lang={lang} categoryList={seoCategoryDataList[0].listData.slice(0,3)} imgDomain={imgDomain} />
				</div>
			</div>
		</section>
	)
}
