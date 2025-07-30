import { useEffect, useRef, useState } from 'preact/hooks';
import cls from 'classnames';
import defaultLogoUrl from '@assets/images/logoDefault.png'
import searchUrl from '@assets/images/search.svg'
import styles from './style.less';
import { appendCreativeIdToHref, trackBiEvent } from '@utils';
import { ICategory, IContent, IContentList, IEnvMap } from '@types';
import { getLocale } from '@utils/locales';
import LinkOrA from '@components/link-or-a';
import LanguageList from './languageList';
import CategoryListData from './CategoryListData';
import { fetchSearchLists } from '@stores';
import IsSearch from './isSearch';
import { LazyImg } from '@components';
import LazyImage from '@components/lazy-img';
import nosearch from '@assets/images/nosearch.png';

interface IProps {
	logo?: string,
	searchResult?: string;
	seoEnvMap: IEnvMap;
	seoCategoryListData: Array<ICategory>;
	ActiveCategory: string;
}
// 是否启用拉取
let useFetch = false;

// 每次拉取条数
const PAGE_SIZE = 12;
let nowPage = 1;
let nowList: Array<IContent>;
export default function HeaderPc(props: IProps) {
	const { searchResult, seoEnvMap, seoCategoryListData, ActiveCategory } = props
	const { widgetId, creativeId, lang, languageList, siteId, theme } = seoEnvMap;
	const { logo } = theme
	const [searchValue, setSearchValue] = useState(searchResult || '');
	const [isLanguage, setIsLanguage] = useState(false)
	const [isMore, setIsMore] = useState(false);
	const [isSearch, setIsSearch] = useState(false);
	const showTime = seoEnvMap && seoEnvMap.timeEnable && seoEnvMap.timeEnable.enable === false ? false : true;
	const [listData, setListData] = useState<Array<IContent>>([]);
	const [loading, setLoading] = useState(false);
	const [isNosearch, setNosearch] = useState(false);
	const [time, setTime] = useState(null);
	const [nextData, setNextData] = useState([]);

	const handleSearch = () => {
		setListData([])
		if (searchValue) {
			setLoading(true);
			fetchSearchLists({
				page_size: PAGE_SIZE,
				page_index: nowPage,
				keyword: searchValue,
				last_id: "",
				site_id: siteId,
				language: lang.toUpperCase(),
				need_other: false
			}).then((res: IContentList) => {
				const { data } = res;
				nowList = listData.concat(data)
				// console.log(nowList, 'nowList')
				setNextData(data)
				setListData(prevListData => {
					const nowList = prevListData.concat(data);
					// console.log(nowList, 'nowList');
					return nowList; // Return the new array for the updated state
				});
				// 当存在数据 且 当前不为最后一页
				if (data && data.length === PAGE_SIZE) {
					useFetch = false;
				}
			}).finally(() => {
				setLoading(false);
			});
		}
	}
	const inputKeyDown = (e: any) => {
		if (e.key === 'Enter') {
			handleSearch()
			setNosearch(true)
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


	// 发送事件
	const sendEvent = (event_name: string) => {
		const params: any = {
			event_name,
			page_id: ActiveCategory
		}
		if (event_name === 'page_leave') {
			params.page_stayduration = (new Date().getTime() - time) / 1000
		}
		trackBiEvent(event_name, params);
	}

	// 滚动事件

	var scrollSearch = () => {
		// console.log(111);
		if (!useFetch) {
			nowPage = nowPage + 1;
			useFetch = true;
			// setLoading(true);
			fetchSearchLists({
				page_size: PAGE_SIZE,
				page_index: nowPage,
				keyword: searchValue,
				last_id: nextData[nextData.length - 1]?.m_id,
				site_id: siteId,
				language: lang.toUpperCase(),
				need_other: false
			}).then((res: IContentList) => {
				const { data } = res;
				nowList = listData.concat(data)
				// console.log(nowList, 'nowList')
				setNextData(data)
				setListData(prevListData => {
					const nowList = prevListData.concat(data);
					// console.log(nowList, 'nowList');
					return nowList; // Return the new array for the updated state
				});
				// 当存在数据 且 当前不为最后一页
				if (data && data.length === PAGE_SIZE) {
					useFetch = false;
				}
			}).finally(() => {
				setLoading(false);
			});
		}

	}


	useEffect(() => {
		setTime(new Date().getTime());
	}, []);

	// 绑定埋点事件
	useEffect(() => {
		if (!loading) {
			return
		}
		sendEvent('page_reach');
	}, [loading])
	useEffect(() => {
		if (!isSearch) {
			setSearchValue("")
			setListData([])
		}
	}, [isSearch])


	const [scrollY, setScrollY] = useState(0);

	const lastRun = useRef(0);

	useEffect(() => {
		const throttleTime = 100;

		const handleScroll = () => {
			const now = Date.now();
			if (now - lastRun.current >= throttleTime) {
				setScrollY(window.scrollY);
				lastRun.current = now;
			}
		};

		window.addEventListener("scroll", handleScroll);
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	return (
		<div className={styles['header-component']}>
			<div className={styles["top"]} style={{ padding: scrollY <= 200 ? '12px 0 24px' : '6px 0' }}>
				{
					scrollY <= 200 && (
						<div className={styles["header-lang"]}>
							<div className={styles["header-policy"]}>
								{
									headerPolicy.map((item, index) => {
										return (
											<>
												<a href={item.url} key={item.name} className={styles['header-policy-item']}>{item.name}</a>
												{
													index !== headerPolicy.length - 1 && (
														<div className={styles["line"]} />
													)
												}
											</>
										)
									})
								}
							</div>
							<div className={styles["header-language"]}>

								<div className={styles["language-item"]} onClick={() => { setIsLanguage(!isLanguage) }}>
									<div className={styles["language-name"]}>{lang}</div>
									<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none" className={cls(styles["language-icon"], isLanguage ? styles["language-icon-active"] : "")}>
										<path d="M8 11L4.5359 6.5L11.4641 6.5L8 11Z" fill="white" fill-opacity="0.5" />
									</svg>
								</div>

								{
									isLanguage && (
										<LanguageList lang={lang} languageList={languageList} setIsLanguage={setIsLanguage} />
									)
								}
							</div>
						</div>
					)
				}

				<div className={styles['header-wrap']} >
					<LinkOrA className={styles['title']} path={appendCreativeIdToHref(`/${lang}`, creativeId, widgetId)} >
						<LazyImg src={logo ? logo : defaultLogoUrl} alt={"logo"} />
					</LinkOrA>
					{/* <a  style={{ backgroundImage:  }}  /> */}
					<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" onClick={() => { setIsSearch(!isSearch) }} className={styles['search-icon']}>
						<path d="M17.2049 15.952L21 19.7462L19.7462 21L15.952 17.2049C14.5402 18.3366 12.7842 18.9522 10.9748 18.9496C6.57271 18.9496 3 15.3769 3 10.9748C3 6.57271 6.57271 3 10.9748 3C15.3769 3 18.9496 6.57271 18.9496 10.9748C18.9522 12.7842 18.3366 14.5402 17.2049 15.952ZM15.4274 15.2945C16.5517 14.1379 17.1797 12.5878 17.1774 10.9748C17.1774 7.54829 14.4013 4.77218 10.9748 4.77218C7.54829 4.77218 4.77218 7.54829 4.77218 10.9748C4.77218 14.4013 7.54829 17.1774 10.9748 17.1774C12.5878 17.1797 14.1379 16.5517 15.2945 15.4274L15.4274 15.2945Z" fill="white" />
					</svg>
				</div>
			</div>
			{
				seoCategoryListData && seoCategoryListData.length > 0 && (
					<div className={styles['class-catrgory']}>
						<CategoryListData scrollY={scrollY} seoCategoryListData={seoCategoryListData} seoEnvMap={seoEnvMap} setIsMore={setIsMore} isMore={isMore} ActiveCategory={ActiveCategory} />
					</div>
				)
			}

			{
				isSearch && (
					<IsSearch isNosearch={isNosearch} creativeId={creativeId} widgetId={widgetId} scrollSearch={scrollSearch} showTime={showTime} loading={loading} imgDomain={seoEnvMap.imgDomain} listData={listData} setIsSearch={setIsSearch} isSearch={isSearch} lang={lang} searchValue={searchValue} inputChange={inputChange} inputKeyDown={inputKeyDown} handleSearch={handleSearch} />
				)
			}

		</div>
	)
}
