import { useState } from 'preact/hooks';
import cls from 'classnames';
import defaultLogoUrl from '@assets/images/logoDefault.png'
import searchUrl from '@assets/images/search.svg'
import styles from './style.less';
import { appendCreativeIdToHref } from '@utils';
import { ICategory, IEnvMap } from '@types';
import Language from '@components/language';
import { getLocale } from '@utils/locales';
import LinkOrA from '@components/link-or-a';

interface IProps {
	logo?: string,
	searchResult?: string;
	seoEnvMap: IEnvMap;
	seoCategoryListData: Array<ICategory>;
}

export default function HeaderPc(props: IProps) {
	const { logo, searchResult, seoEnvMap, seoCategoryListData } = props
	const { widgetId, creativeId, lang, languageList } = seoEnvMap;
	const [searchValue, setSearchValue] = useState(searchResult || '');
	const [isLanguage, setIsLanguage] = useState(false)

	const handleSearch = () => {
		if (searchValue) {
			window.location.href = `/${lang}/search-result?search_result=${searchValue}`
		}
	}
	const inputKeyDown = (e: any) => {
		if (searchValue && e.key === 'Enter') {
			window.location.href = `/${lang}/search-result?search_result=${searchValue}`
		}
	}
	const inputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		setSearchValue(e.target.value)
	}

	var headerPolicy = [
		{
			name: getLocale(lang, "about_us"),
			url: appendCreativeIdToHref(
				`/${lang}/about-us`,
				creativeId,
				widgetId
			)
		}, {
			name: getLocale(lang, "privacy_policy"),
			url: appendCreativeIdToHref(
				`/${lang}/privacy-policy`,
				creativeId,
				widgetId
			)
		}, {
			name: getLocale(lang, "contact_us"),
			url: appendCreativeIdToHref(
				`/${lang}/contact-me`,
				creativeId,
				widgetId
			)
		}, {
			name: getLocale(lang, "terms_of_use"),
			url: appendCreativeIdToHref(
				`/${lang}/terms-of-use`,
				creativeId,
				widgetId
			)
		}
	]

	return (
		<div className={styles['header-component']}>
			<div className={styles["top"]}>
				<div className={styles["header-lang"]}>
					<div className={styles["header-policy"]}>
						{
							headerPolicy.map(item => {
								return (
									<a href={item.url} key={item.name} className={styles['header-policy-item']}>{item.name}</a>
								)
							})
						}
					</div>
					<div className={styles["header-language"]}>

						<div className={styles["language-item"]} onClick={() => { setIsLanguage(!isLanguage) }}>
							<div className={styles["language-name"]}>{lang}</div>
							<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none" className={styles["language-icon"]}>
								<path d="M8 11L4.5359 6.5L11.4641 6.5L8 11Z" fill="white" fill-opacity="0.5" />
							</svg>
						</div>

						{
							isLanguage && (
								<div className={styles["language-list"]}>
									{
										languageList.map(item => {
											return (
												<LinkOrA path={`/${item.code}`} className={`${styles["language-list-item"]} ${item.code === lang ? styles["active"] : ""}`}>{item.name}</LinkOrA>
											)
										})
									}
								</div>
							)
						}
					</div>
					{/* <Language seoEnvMap={seoEnvMap} /> */}
				</div>
				<div className={styles['header-wrap']}>
					<a className={styles['title']} style={{ backgroundImage: logo ? `url(${logo})` : `url(${defaultLogoUrl})` }} href={appendCreativeIdToHref(`/${lang}`, creativeId, widgetId)} />
					<div className={cls(styles['header-search'])}>
						<img src={searchUrl} alt="" onClick={handleSearch} />
						{/* <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
							<path d="M17.2049 15.952L21 19.7462L19.7462 21L15.952 17.2049C14.5402 18.3366 12.7842 18.9522 10.9748 18.9496C6.57271 18.9496 3 15.3769 3 10.9748C3 6.57271 6.57271 3 10.9748 3C15.3769 3 18.9496 6.57271 18.9496 10.9748C18.9522 12.7842 18.3366 14.5402 17.2049 15.952ZM15.4274 15.2945C16.5517 14.1379 17.1797 12.5878 17.1774 10.9748C17.1774 7.54829 14.4013 4.77218 10.9748 4.77218C7.54829 4.77218 4.77218 7.54829 4.77218 10.9748C4.77218 14.4013 7.54829 17.1774 10.9748 17.1774C12.5878 17.1797 14.1379 16.5517 15.2945 15.4274L15.4274 15.2945Z" fill="white" />
						</svg> */}
						{/* <input type="text" placeholder="Search..." value={searchValue} onChange={inputChange} onKeyDown={inputKeyDown} /> */}
					</div>
				</div>
			</div>
			{
				seoCategoryListData && seoCategoryListData.length > 0 && (
					<div className={styles["bottom"]}>
						<div className={styles["header-nav"]}>
							{
								seoCategoryListData.map((item, index) => {
									let aHref = `/${lang}/list/${item.name}`;
									return (
										<LinkOrA path={appendCreativeIdToHref(
											aHref,
											creativeId,
											widgetId
										)}>
											{item.name}
										</LinkOrA>
									)
								})
							}
						</div>
					</div>
				)
			}

		</div>
	)
}
