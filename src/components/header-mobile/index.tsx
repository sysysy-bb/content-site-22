import { useState } from 'preact/hooks';
import styles from './style.less';
import { IEnvMap } from '@types';
import deletePng from '@assets/images/delete.png'
import SearchPng from '@assets/images/charm_search.png'
import { PageHeader } from '@components';
import { appendCreativeIdToHref } from '@utils';



interface IProps {
	seoEnvMap: IEnvMap;
	useMenu:boolean
	seoCategoryListData: Array<string>;
	searchResult?: string;
	activeCategory: string,

}

export default function HeaderMobile(props: IProps) {
	const { seoEnvMap, useMenu, seoCategoryListData } = props;
	const { theme, creativeId, widgetId } = seoEnvMap;
	const { logo } = theme || {};
	const [showInput, setShowInput] = useState(false);
	const [showSearch, setShowSearch] = useState(true);
	const [inputValue,setInputValue] = useState(null);
	
	const toggleInput = () => {
		setShowInput(!showInput);
		setShowSearch(!showSearch)
	};
	const saveValue = (e:String) => {
		setInputValue(e)
		// console.log(e);
		
	}
	const showSearchResult = () =>{
		if(inputValue) {
			window.location.href = `/search-result?search_result=${inputValue}`
		}
	}
	const inputKeyDown = (e: any) => {
		if (inputValue && e.key === 'Enter') {
			window.location.href = `/search-result?search_result=${inputValue}`
		}
	}
	return (
		<div className={styles['header-component-mobile']}>
			<div className={styles['header-content']}>
				<a className={styles['title']} href={appendCreativeIdToHref('/', creativeId, widgetId)} title="Maticoo News" style={{ backgroundImage: logo ? `url(${logo})`: '' }}/>
				{
					showSearch &&
					<span className={styles['toSearch']} onClick={toggleInput} />
				}
				{showInput ? (
					<div className={styles['header-content-input']}>
							<input
								type="text"
								value={inputValue}
								placeholder="Search..."
								className={styles['header-input']}
								onChange={(e) => saveValue(e.target.value)}
								onKeyDown={inputKeyDown}
							/>
							<img src={SearchPng} alt="Icon 1" className={styles['input-search']} onClick={showSearchResult}/>
							<img src={deletePng} alt="Icon 2" className={styles['input-delete']} onClick={toggleInput}/>
						</div>
					) : null
				}	
			</div>
			{
				useMenu ?(
					<div className={styles['header-menu']}>
						<PageHeader activeCategory={''} seoCategoryListData={ seoCategoryListData } creativeId={creativeId} showSocial={false}/>
					</div>
				): null
			}
		</div>
	)
}
