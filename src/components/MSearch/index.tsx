import styles from "./style.less";
import Empty from "@assets/images/empty.png";
import { getLocale } from "@utils/locales";
import {
    useState,
    useEffect,
    useRef,
    useCallback,
    useMemo,
} from "preact/hooks";
import { fetchResultList, fetchSearchLists } from "@stores";
import { debounce } from "@utils";
import ResultCard from "./ResultList"
import { ContentLoadMore } from "@components"
import { IContentList } from "@types";
interface IProps {
    lang: string;
    creativeId: string;
    imgDomain: string;
    onClose: () => void;
    siteId: string;
    showTime: boolean;
    widgetId: string;
}

// 是否启用拉取
let useFetch = false;

// 每次拉取条数
let nowPage = 1;
// ...existing code...
export default function MSearch(props: IProps) {
    const { lang, creativeId, imgDomain, onClose, siteId, showTime, widgetId } = props;
    const [searchValue, setSearchValue] = useState("");
    const [resultList, setResultList] = useState<any[]>([]);
    const [hasMore, setHasMore] = useState(true);
    // const [loading, setLoading] = useState(false);
    const [load, setLoad] = useState(false);
    const [isLoadingMore, setIsLoadingMore] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);
    const [hasSearched, setHasSearched] = useState(false);
    // const [nextData, setNextData] = useState([]);
    const isMountedRef = useRef(true);
    const [page, setPage] = useState(1);
    const PAGE_SIZE = 12;
    let nowList: any[] = [];

    useEffect(() => {
        if (inputRef.current) {
            inputRef.current.focus();
        }
    }, []);

    const handleSearch = useCallback(
        async (keyword: string) => {
            if (!isMountedRef.current) return;
            if (keyword.trim() === "") {
                setResultList([]);
                setHasMore(true);
                setHasSearched(false); // 关键：清空时也要重置
                return;
            }
            setHasSearched(true);
            setLoad(true);
            try {
                const params = {
                    page_size: 24,
                    page_index: 1,
                    keyword,
                    site_id: siteId,
                    last_id: "",

                    language: lang.toUpperCase(),
                    need_other: false
                };
                const res = await fetchSearchLists(params);
                if (isMountedRef.current) {
                    setResultList(res.data || []);
                    setHasMore(res.data.length >= params.page_size);
                    setHasSearched(true); // 关键：请求完成后再设置
                    setTimeout(
                        () => inputRef.current && inputRef.current.focus(),
                        0
                    );
                }
            } catch (err) {
                console.error("Search error:", err);
                if (isMountedRef.current) {
                    setResultList([]);
                    setHasSearched(true); // 关键：请求完成后再设置
                    setTimeout(
                        () => inputRef.current && inputRef.current.focus(),
                        0
                    );
                }
            } finally {
                if (isMountedRef.current) {
                    setLoad(false); // 结束 loading
                }
            }
        }
        , [siteId])

    // 只处理输入框内容变化，不触发搜索
    const handleInputChange = useCallback(
        (e: any) => {
            const value = e.target.value;
            setSearchValue(value);
            setPage(1);
            setHasMore(true);
            setHasSearched(false);
        },
        []
    );

    // 按下回车时才触发搜索
    const handleInputKeyDown = useCallback(
        (e: any) => {
            if (e.key === "Enter") {
                handleSearch(searchValue);
            }
        },
        [handleSearch, searchValue]
    );




    const [loading, setLoading] = useState(false);
    const [nextData, setNextData] = useState([]);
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
                last_id: resultList[resultList.length - 1].m_id,
                site_id: siteId,
                language: lang.toUpperCase(),
                need_other: false
            }).then((res: IContentList) => {
                const { data } = res;
                nowList = resultList.concat(data)
                // console.log(nowList, 'nowList')
                setNextData(data)
                setResultList(prevListData => {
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
    }, [lastItemRef, resultList, loading]);

    return (
        <div className={styles["m-search-warp"]}>
            <div className={styles["top"]}>
                <svg className={styles["close"]} onClick={onClose} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path fill-rule="evenodd" clip-rule="evenodd" d="M15 4L17 6L11 12L17 18L15 20L7 12L15 4Z" fill="black" />
                </svg>
                <div className={styles["input"]}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path fill-rule="evenodd" clip-rule="evenodd" d="M6.68108 15.433C5.4341 13.8254 4.84641 11.803 5.03758 9.77746C5.22874 7.75189 6.1844 5.87522 7.71013 4.52925C9.23586 3.18328 11.217 2.46912 13.2506 2.53205C15.2842 2.59497 17.2175 3.43027 18.6571 4.868C20.0979 6.30672 20.936 8.24072 21.0004 10.2759C21.0648 12.311 20.3508 14.2941 19.0039 15.8211C17.6569 17.3481 15.7784 18.304 13.7511 18.4941C11.7238 18.6841 9.70038 18.094 8.09308 16.844L8.05008 16.889L3.80808 21.132C3.71517 21.2249 3.60487 21.2986 3.48348 21.3489C3.36209 21.3992 3.23198 21.4251 3.10058 21.4251C2.96919 21.4251 2.83908 21.3992 2.71769 21.3489C2.59629 21.2986 2.48599 21.2249 2.39308 21.132C2.30017 21.0391 2.22647 20.9288 2.17619 20.8074C2.12591 20.686 2.10003 20.5559 2.10003 20.4245C2.10003 20.2931 2.12591 20.163 2.17619 20.0416C2.22647 19.9202 2.30017 19.8099 2.39308 19.717L6.63608 15.475L6.68108 15.433ZM8.75708 6.283C8.19248 6.83848 7.74345 7.50025 7.43588 8.23013C7.12832 8.96002 6.96831 9.74358 6.96508 10.5356C6.96185 11.3277 7.11548 12.1125 7.41709 12.8449C7.7187 13.5772 8.16233 14.2426 8.72239 14.8027C9.28245 15.3627 9.94785 15.8064 10.6802 16.108C11.4126 16.4096 12.1974 16.5632 12.9895 16.56C13.7815 16.5568 14.5651 16.3968 15.2949 16.0892C16.0248 15.7816 16.6866 15.3326 17.2421 14.768C18.3522 13.6397 18.9714 12.1184 18.965 10.5356C18.9585 8.9528 18.3269 7.43664 17.2077 6.31741C16.0884 5.19817 14.5723 4.56654 12.9895 4.5601C11.4066 4.55365 9.88539 5.17292 8.75708 6.283Z" fill="black" />
                    </svg>
                    <input
                        onChange={handleInputChange}
                        onKeyDown={handleInputKeyDown}
                        autoFocus
                        value={searchValue}
                        ref={inputRef}
                        type="text"
                        placeholder={getLocale(lang, "search")}
                    />
                </div>
            </div>
            <div className={styles["search-title"]}>
                {searchValue}
            </div>
            {/* {
                resultList.length > 0 ? (
                    <>

                        <div className={styles["search-results"]}>{
                            resultList.map((item, index) => (
                                <div ref={index === resultList.length - 1 ? lastItemRef : null}>
                                    <ResultCard
                                        widgetId={widgetId}
                                        key={`${item?.id || index}`}
                                        imgDomain={imgDomain}
                                        creativeId={creativeId}
                                        lang={lang}
                                        showTime={showTime}
                                        item={item}
                                    />
                                </div>
                            ))
                        }
                        </div>

                    </>
                ) : (
                    <div className={styles["empty"]}>
                        <img src={Empty} alt="empty" />
                    </div>
                )
            } */}
            {/* {
                hasSearched ? (
                    resultList && resultList.length > 0 ? (
                        <div className={styles["search-results"]}>
                            {resultList.map((item, index) => (
                                <div ref={index === resultList.length - 1 ? lastItemRef : null}>
                                    <ResultCard
                                        widgetId={widgetId}
                                        key={`${item?.id || index}`}
                                        imgDomain={imgDomain}
                                        creativeId={creativeId}
                                        lang={lang}
                                        showTime={showTime}
                                        item={item}
                                    />
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className={styles["empty"]}>
                            <img src={Empty} alt="empty" />
                        </div>
                    )
                ) : null  // 未搜索时不展示任何结果
            } */}
            {load ? (
                <div className={styles["loading"]}></div> // 你可以替换为 loading 图标或动画
            ) : resultList.length > 0 ? (
                <div className={styles["search-results"]}>
                    {resultList.map((item, index) => (
                        <div ref={index === resultList.length - 1 ? lastItemRef : null}>
                            <ResultCard
                                widgetId={widgetId}
                                key={`${item?.id || index}`}
                                imgDomain={imgDomain}
                                creativeId={creativeId}
                                lang={lang}
                                showTime={showTime}
                                item={item}
                            />
                        </div>
                    ))}
                </div>
            ) : hasSearched ? (
                <div className={styles["empty"]}>
                    <img src={Empty} alt="empty" />
                </div>
            ) : null}



        </div>
    )
}
