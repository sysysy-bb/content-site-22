
import LinkOrA from '@components/link-or-a';
import styles from './style.less';
import { getLocale } from '@utils/locales';
import { IContent, IEnvMap } from '@types';
import { useEffect, useRef } from 'preact/hooks';
import noneImg from '@assets/images/nosearch.png'
import LazyImg from '@components/lazy-img';
import { appendCreativeIdToHref, getFormattedDateTwo, getScaleImgSrc } from '@utils';

interface IProps {
	setIsSearch: (value: boolean) => void;
	isSearch: boolean;
	lang: string;
	searchValue: string;
	inputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
	handleSearch: () => void;
	inputKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => void;
	listData: Array<IContent>;
	loading: boolean;
	imgDomain: string;
	showTime: boolean;
	scrollSearch: () => void
	creativeId: string
	widgetId: string
	isNosearch:boolean
}


export default function IsSearch(props: IProps) {
	const { isNosearch,setIsSearch, isSearch, lang, searchValue, inputChange, handleSearch, inputKeyDown, listData, loading, imgDomain, showTime, scrollSearch, creativeId, widgetId } = props;
	const lastItemRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		// console.log(lastItemRef.current, 'lastItemRef');

		if (!lastItemRef.current) return;

		const observer = new IntersectionObserver(([entry]) => {
			if (entry.isIntersecting) {
				scrollSearch()
			}
		}, {
			root: null,
			rootMargin: '0px',
			threshold: 0.1
		});

		observer.observe(lastItemRef.current);

		return () => {
			observer.disconnect();
		};
	}, [lastItemRef, listData, loading]);

	return (
		<div className={styles['search-box']} onClick={() => { setIsSearch(!isSearch) }}>
			<div className={styles['search-input']} onClick={() => { event.stopPropagation() }}>
				<div className={styles['search-input-icon']}>
					<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" onClick={() => { setIsSearch(!isSearch) }}>
						<path d="M19 6.41L17.59 5L12 10.59L6.41 5L5 6.41L10.59 12L5 17.59L6.41 19L12 13.41L17.59 19L19 17.59L13.41 12L19 6.41Z" fill="black" />
					</svg>
				</div>
				<div className={styles['search-input-box']}>
					<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" onClick={handleSearch}>
						<path fill-rule="evenodd" clip-rule="evenodd" d="M10.5 4.00001C8.77609 4.00001 7.12279 4.68483 5.90381 5.90382C4.68482 7.1228 4 8.7761 4 10.5C4 12.2239 4.68482 13.8772 5.90381 15.0962C7.12279 16.3152 8.77609 17 10.5 17C12.2239 17 13.8772 16.3152 15.0962 15.0962C16.3152 13.8772 17 12.2239 17 10.5C17 8.7761 16.3152 7.1228 15.0962 5.90382C13.8772 4.68483 12.2239 4.00001 10.5 4.00001ZM2 10.5C2.00012 9.1446 2.32436 7.80887 2.94569 6.60427C3.56702 5.39966 4.46742 4.3611 5.57175 3.57525C6.67609 2.78939 7.95235 2.27902 9.29404 2.08672C10.6357 1.89442 12.004 2.02576 13.2846 2.46979C14.5652 2.91382 15.7211 3.65766 16.6557 4.63925C17.5904 5.62084 18.2768 6.81171 18.6576 8.11252C19.0384 9.41333 19.1026 10.7864 18.8449 12.117C18.5872 13.4477 18.015 14.6975 17.176 15.762L20.828 19.414C21.0102 19.6026 21.111 19.8552 21.1087 20.1174C21.1064 20.3796 21.0012 20.6304 20.8158 20.8158C20.6304 21.0012 20.3796 21.1064 20.1174 21.1087C19.8552 21.111 19.6026 21.0102 19.414 20.828L15.762 17.176C14.5086 18.164 13.0024 18.7792 11.4157 18.9511C9.82905 19.123 8.22602 18.8448 6.79009 18.1482C5.35417 17.4517 4.14336 16.3649 3.29623 15.0123C2.44911 13.6597 1.99989 12.096 2 10.5ZM9.5 7.00001C9.5 6.73479 9.60536 6.48044 9.79289 6.2929C9.98043 6.10537 10.2348 6.00001 10.5 6.00001C11.6935 6.00001 12.8381 6.47412 13.682 7.31803C14.5259 8.16194 15 9.30654 15 10.5C15 10.7652 14.8946 11.0196 14.7071 11.2071C14.5196 11.3947 14.2652 11.5 14 11.5C13.7348 11.5 13.4804 11.3947 13.2929 11.2071C13.1054 11.0196 13 10.7652 13 10.5C13 9.83697 12.7366 9.20108 12.2678 8.73224C11.7989 8.2634 11.163 8.00001 10.5 8.00001C10.2348 8.00001 9.98043 7.89465 9.79289 7.70712C9.60536 7.51958 9.5 7.26523 9.5 7.00001Z" fill="black" />
					</svg>
					<input type="text" placeholder={getLocale(lang, "search")} value={searchValue} onChange={inputChange} onKeyDown={inputKeyDown} />
				</div>

				{
					loading ? (
						<div className={styles["loading-container"]}>
							<div className={styles["loading"]}></div>
						</div>
					) : (
						<>
							{
								listData && listData.length !== 0 ? (
									<div className={styles["search-result-list"]}>
										{
											listData.map((item, index) => {
												return (
													<LinkOrA path={appendCreativeIdToHref(`/${lang}/${item.path || item.id}`, creativeId, widgetId)} className={styles["search-result-list-item"]}>
														<LazyImg src={getScaleImgSrc(item, imgDomain, '162*149')} alt={item.title} />
														<div className={styles["search-result-list-text"]} ref={index === listData.length - 1 ? lastItemRef : null}>
															<div className={styles["title-text"]}>{item.title}</div>
															{
																showTime && (

																	<div className={styles["time"]}>
																		{
																			getFormattedDateTwo(item.published_time)
																		}
																	</div>
																)
															}
														</div>
													</LinkOrA>
												)
											})
										}
									</div>
								) : (
									searchValue && isNosearch && (
										<>
											<div className={styles["none-result"]}>
												<img src={noneImg} className={styles["none_img"]} alt="" />

												{/* <div className={styles["none-text"]}>
												{getLocale(lang, 'no_result')}
											</div> */}
											</div>
										</>
									)

								)
							}
						</>
					)
				}
			</div>
		</div>
	)
}
