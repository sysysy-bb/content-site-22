import { useState } from 'preact/hooks';
import cls from 'classnames';
import defaultLogoUrl from '@assets/images/logoDefault.png'
import searchUrl from '@assets/images/search.svg'
import styles from './style.less';
import { appendCreativeIdToHref } from '@utils';
import { IEnvMap } from '@types';

interface IProps {
	logo?: string,
	searchResult?: string;
	seoEnvMap: IEnvMap;
}

export default function HeaderPc(props: IProps) {
	const { logo, searchResult, seoEnvMap } = props
	const { widgetId, creativeId } = seoEnvMap;
	const [searchValue, setSearchValue] = useState(searchResult || '');

	const handleSearch = () => {
		if (searchValue) {
			window.location.href = `/search-result?search_result=${searchValue}`
		}
	}
	const inputKeyDown = (e: any) => {
		if (searchValue && e.key === 'Enter') {
			window.location.href = `/search-result?search_result=${searchValue}`
		}
	}
	const inputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		setSearchValue(e.target.value)
	}
	
	return (
		<div className={styles['header-component']}>
			<div className={styles['header-wrap']}>
				<a className={styles['title']} style={{ backgroundImage: logo ? `url(${logo})`: `url(${defaultLogoUrl})` }} href={appendCreativeIdToHref('/', creativeId, widgetId)}/>
				<div className={cls(styles['header-search'])}>
					<img src={searchUrl} alt="" onClick={handleSearch}/>
					<input type="text" placeholder="Search..." value={searchValue} onChange={inputChange} onKeyDown={inputKeyDown}/>
				</div>
			</div>
		</div>
	)
}
