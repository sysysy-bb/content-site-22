
import { useState, useEffect } from 'preact/hooks';
import styles from './style.less';
import { ICategory, ICategoryList, IEnvMap } from '@types';

interface  IProps {
	seoEnvMap: IEnvMap;
	seoActiveCategory: ICategory;
	seoCategoryListData: Array<ICategory>;
	seoCategoryList: Array<ICategoryList>;
}
export default function App(props: IProps) {

	return (
		<section className={styles['index-wrap-pc']}>
			index- pc
		</section>
	)
}
