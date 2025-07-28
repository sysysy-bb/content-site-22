import { useState } from 'preact/hooks';
import styles from './style.less';
import { ICategory, IEnvMap } from '@types';
import deletePng from '@assets/images/delete.png'
import SearchPng from '@assets/images/charm_search.png'
import { PageHeader } from '@components';
import { appendCreativeIdToHref } from '@utils';
import defaultLogo from "@assets/images/logoDefault.png"
import cls from 'classnames';
import { getLocale } from '@utils/locales';
import { MSearch } from '@components';

interface IProps {
	seoEnvMap: IEnvMap;
	useMenu: boolean
	seoCategoryListData: Array<ICategory>;
	searchResult?: string;
	seoActiveCategory: string

}

export default function HeaderMobile(props: IProps) {
	const { seoEnvMap, useMenu, seoCategoryListData, seoActiveCategory } = props;
	const { theme, creativeId, lang, languageList,imgDomain,siteId,timeEnable,widgetId } = seoEnvMap;
	const { logo } = theme || {};
	const [showMenu, setShowMenu] = useState(false);
	const [showInput, setShowInput] = useState(false);
	const [showSearch, setShowSearch] = useState(false);
	const [showLanguge, setShowLanguage] = useState(false);
	const [inputValue, setInputValue] = useState(null);
	const showTime = timeEnable && timeEnable.enable === false ? false : true;

	const toggleInput = () => {
		setShowInput(!showInput);
		setShowSearch(!showSearch)
	};
	const saveValue = (e: String) => {
		setInputValue(e)
		// console.log(e);

	}
	const showSearchResult = () => {
		if (inputValue) {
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
				<a className={styles['title']} style={{ backgroundImage: `url(${logo ? logo : defaultLogo})` }} href={appendCreativeIdToHref(`/${lang}`, creativeId,widgetId)} title="Maticoo News" />
				<div className={styles['right']}>
					<svg onClick={() => setShowMenu(true)} xmlns="http://www.w3.org/2000/svg" width="24" height="25" viewBox="0 0 24 25" fill="none">
						<path d="M4.125 18.875H19.875M4.125 12.875H19.875M4.125 6.875H19.875" stroke="black" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" />
					</svg>
					<svg onClick={() => {setShowSearch(true)}
					} xmlns="http://www.w3.org/2000/svg" width="24" height="25" viewBox="0 0 24 25" fill="none">
						<path d="M17.2049 16.452L21 20.2462L19.7462 21.5L15.952 17.7049C14.5402 18.8366 12.7842 19.4522 10.9748 19.4496C6.57271 19.4496 3 15.8769 3 11.4748C3 7.07271 6.57271 3.5 10.9748 3.5C15.3769 3.5 18.9496 7.07271 18.9496 11.4748C18.9522 13.2842 18.3366 15.0402 17.2049 16.452ZM15.4274 15.7945C16.5517 14.6379 17.1797 13.0878 17.1774 11.4748C17.1774 8.04829 14.4013 5.27218 10.9748 5.27218C7.54829 5.27218 4.77218 8.04829 4.77218 11.4748C4.77218 14.9013 7.54829 17.6774 10.9748 17.6774C12.5878 17.6797 14.1379 17.0517 15.2945 15.9274L15.4274 15.7945Z" fill="black" />
					</svg>
				</div>
				{/* {
					showSearch &&
					<span className={styles['toSearch']} onClick={toggleInput} />
				} */}
				{/* {showInput ? (
					<div className={styles['header-content-input']}>
						<input
							type="text"
							value={inputValue}
							placeholder="Search..."
							className={styles['header-input']}
							onChange={(e) => saveValue(e.target.value)}
							onKeyDown={inputKeyDown}
						/>
						<img src={SearchPng} alt="Icon 1" className={styles['input-search']} onClick={showSearchResult} />
						<img src={deletePng} alt="Icon 2" className={styles['input-delete']} onClick={toggleInput} />
					</div>
				) : null
				} */}
			</div>
			{
				showMenu && (
					<>
						<div className={styles['menu']}>
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="37"
								height="37"
								viewBox="0 0 37 37"
								fill="none"
								className={styles['close']}
								onClick={() => setShowMenu(false)}
							>
								<path
									d="M10.7151 10.866L25.7151 25.866M10.7151 25.866L25.7151 10.866"
									stroke="black"
									stroke-width="3"
									stroke-linecap="round"
									stroke-linejoin="round"
								/>
							</svg>
							<div className={styles['list']}>
								{
									seoCategoryListData && seoCategoryListData.map((item, index) => (
										<a href={appendCreativeIdToHref(`/${lang}/list/${item.name}`,
											creativeId,widgetId)} className={cls(
												styles["list-item"],
												seoActiveCategory === item.name &&
												styles["active"]
											)}>
											{item.name}
										</a>
									))
								}
								<div className={styles["m-footer"]}>
									<div className={styles["top"]}>
										<div className={styles["top-item"]}>
											<a
												href={appendCreativeIdToHref(
													`/${lang}/about-us`,
													creativeId,widgetId
												)}
											>
												{getLocale(lang, "about_us")}
											</a>
											<svg xmlns="http://www.w3.org/2000/svg" width="3" height="3" viewBox="0 0 3 3" fill="none">
												<circle cx="1.5" cy="1.5" r="1" fill="#474747" />
											</svg>
										</div>
										<div className={styles["top-item"]}>
											<a
												href={appendCreativeIdToHref(
													`/${lang}/privacy-policy`,
													creativeId,widgetId
												)}
											>
												{getLocale(lang, "privacy_policy")}
											</a>
											<svg xmlns="http://www.w3.org/2000/svg" width="3" height="3" viewBox="0 0 3 3" fill="none">
												<circle cx="1.5" cy="1.5" r="1" fill="#474747" />
											</svg>
										</div>
										<div className={styles["top-item"]}>
											<a
												href={appendCreativeIdToHref(
													`/${lang}/contact-me`,
													creativeId,widgetId
												)}
											>
												{getLocale(lang, "contact_us")}
											</a>


										</div>
										<div className={styles["top-item"]}>
											<svg xmlns="http://www.w3.org/2000/svg" width="3" height="3" viewBox="0 0 3 3" fill="none">
												<circle cx="1.5" cy="1.5" r="1" fill="#474747" />
											</svg>
											<a
												href={appendCreativeIdToHref(
													`/${lang}/terms-of-use`,
													creativeId,widgetId
												)}
											>
												{getLocale(lang, "terms_of_use")}
											</a>
											<svg xmlns="http://www.w3.org/2000/svg" width="3" height="3" viewBox="0 0 3 3" fill="none">
												<circle cx="1.5" cy="1.5" r="1" fill="#474747" />
											</svg>
										</div>
										<div onClick={() => {
											setShowLanguage(true); 
										}} className={styles["language"]}>
											{getLocale(lang,'language')}
										</div>

									</div>
									<div className={styles["bottom"]}>
										{getLocale(
											lang,
											"Copyright © 2025 All Rights Reserved"
										)}
									</div>
								</div>
							</div>

						</div>

					</>
				)
			}
			{
				showLanguge && (
					<div className={styles["language-model"]}>
						<svg
							xmlns="http://www.w3.org/2000/svg"
							width="19"
							height="19"
							viewBox="0 0 19 19"
							fill="none"
							className={styles["close"]}
							onClick={() => setShowLanguage(false)}
						>
							<path
								d="M1.93018 2.23193L16.9302 17.2319M1.93018 17.2319L16.9302 2.23193"
								stroke="black"
								stroke-width="3"
								stroke-linecap="round"
								stroke-linejoin="round"
							/>
						</svg>
						<div className={styles["list"]}>
							{languageList.map((item, index) => {
								return (
									<a
										href={`/${item.code}`}
										className={cls(
											styles["list-item"],
											lang === item.code && styles["active"]
										)}
									>
										{item.name}
									</a>
								);
							})}
						</div>
					</div>
				)
			}
			{
				showSearch && (
					<MSearch widgetId={widgetId} siteId={siteId} lang={lang} showTime={showTime} creativeId={creativeId} onClose={() => setShowSearch(false)} imgDomain={imgDomain} />
				)
			}
		</div>
	)
}
