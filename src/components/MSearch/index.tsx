import "./style.less";
import Empty from "@assets/images/empty.png";
import { getLocale } from "@utils/locales";
import {
    useState,
    useEffect,
    useRef,
    useCallback,
    useMemo,
} from "preact/hooks";
import { fetchResultList } from "@stores";
import { debounce } from "@utils";

interface IProps {
    lang: string;
    creativeId: string;
    imgDomain: string;
    onClose: () => void;
    siteId: string;
    showTime: boolean;
}
export default function MSearch(props: IProps) {
    const { lang, creativeId, imgDomain, onClose, siteId, showTime } = props;
    const [searchValue, setSearchValue] = useState("");
    const [resultList, setResultList] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);
    const [hasMore, setHasMore] = useState(true);
    const [isLoadingMore, setIsLoadingMore] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);
    const isMountedRef = useRef(true);
    const [page, setPage] = useState(1);
    const PAGE_SIZE = 12;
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
                return;
            }
            setLoading(true);
            try {
                const params = {
                    page_index: 1,
                    page_size: 24,
                    keyword,
                    site_id: siteId,
                };
                const res = await fetchResultList(params);
                if (isMountedRef.current) {
                    setResultList(res.data || []);
                    setHasMore(res.data.length >= params.page_size); // 更新 hasMore
                    setTimeout(
                        () => inputRef.current && inputRef.current.focus(),
                        0
                    );
                }
            } catch (err) {
                console.error("Search error:", err);
                if (isMountedRef.current) {
                    setResultList([]);
                    setTimeout(
                        () => inputRef.current && inputRef.current.focus(),
                        0
                    );
                }
            } finally {
                if (isMountedRef.current) setLoading(false);
            }
        }
        , [siteId])
    // 防抖搜索函数
    const debouncedSearch = useMemo(
        () => debounce(handleSearch, 500),
        [handleSearch]
    );
    const handleInputChange = useCallback(
        (e: any) => {
            const value = e.target.value;
            setSearchValue(value);
            debouncedSearch(value);
            setPage(1);
            setHasMore(true);
        }
        , [debouncedSearch]);
    useEffect(() => {
        return () => debouncedSearch.cancel?.();
    }, [debouncedSearch]);

    const loadMoreSearchResults = useCallback(async () => {
        if (!hasMore || isLoadingMore || !searchValue) return;

        setIsLoadingMore(true);
        try {
            const params = {
                page_index: page + 1, // 直接使用下一页
                page_size: PAGE_SIZE,
                keyword: searchValue,
                site_id: siteId,
            };
            const res = await fetchResultList(params);
            if (!isMountedRef.current) return;

            setResultList((prev) => [...prev, ...res.data]);
            setPage((prev) => prev + 1);
            setHasMore(res.data.length >= PAGE_SIZE);
        } catch (error) {
            console.error("Load more error:", error);
        } finally {
            setIsLoadingMore(false);
        }
    }, [page, searchValue, siteId, hasMore, isLoadingMore]);

    // 防抖的加载更多函数
    const debouncedLoadMore = useMemo(
        () => debounce(loadMoreSearchResults, 300),
        [loadMoreSearchResults]
    );
    return (
        <div>111</div>
    )
}