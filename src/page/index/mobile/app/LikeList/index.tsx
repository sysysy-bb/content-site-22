import { useState } from "preact/hooks";
import LazyImage from "@components/lazy-img";
import styles from "./style.less";
import { appendCreativeIdToHref, getScaleImgSrc } from "@utils";
import { trackBiEvent } from "@utils";
import { gtmEvent } from "@utils";
import cls from "classnames";
import { fetchList } from "@stores";
import { IEnvMap } from "@types";
import { ContentLoadMore, LinkOrA } from "@components";
interface IProps {
    list: any[]
    imgDomain: string;
    creativeId: string;
    lang: string;
    showTime: boolean;
    category: string;
    widgetId: string;

}
// 每次拉取条数
const PAGE_SIZE = 12;
let nowPage = 2;
export default function LikeList(props: IProps) {

    const { imgDomain, creativeId, lang, showTime, list, category, widgetId } = props;
    const [listData, setListData] = useState(list);


    const [hasMore, setHasMore] = useState(true); // 是否有更多数据
    // const { title, type, path, published_time, category, id } = item;
    // type[1.站点内容, 2.search广告]


    // const href = isSelfContent ? `/${id}` : link;
    // const href = appendCreativeIdToHref(`/${lang}/${path || id}`, creativeId);

    const onContentClick = (type: number, title: string) => {
        const isSelfContent = type === 1;
        if (!isSelfContent) {
            return;
        }
        const params = {
            event_name: "news_click",
            page_id: category,
        };
        trackBiEvent("news_click", params);

        // 发送gtm事件: 内容点击事件
        gtmEvent("item_click", {
            event_label: title,
        });
    };
    const loadMoreData = async () => {

        if (!hasMore) return;
        fetchList({
            page_index: nowPage,
            page_size: PAGE_SIZE,
            category: category,
            last_published_time: listData[listData.length - 1].published_time,
            last_id: listData[listData.length - 1].m_id,
            language: lang.toUpperCase(),
            need_other: false
        }).then((res) => {
            setListData((prevData) => [...prevData, ...res.data]);
            nowPage++;
            if (res.data.length < PAGE_SIZE) {
                setHasMore(false);
            }
        })

    }
    function formatDateTimeLocal(timeString: string) {
        const date = new Date(timeString)
        const year = date.getFullYear()
        const month = String(date.getMonth() + 1).padStart(2, "0")
        const day = String(date.getDate()).padStart(2, "0")
        const hours = String(date.getHours()).padStart(2, "0")
        const mins = String(date.getMinutes()).padStart(2, "0")
        return `${year}-${month}-${day} ${hours}:${mins}`
    }

    return (
        <>
            {
                listData.map((item, index) => {
                    return (
                        <>
                            <LinkOrA className={cls(styles["result-card"])} path={appendCreativeIdToHref(`/${lang}/${item.path || item.id}`, creativeId, widgetId)} onClick={() => onContentClick(item.type, item.title)}
                            >
                                <div className={styles["img"]}>
                                    <LazyImage src={getScaleImgSrc(item, imgDomain, '157*131')} alt={item.title} />
                                </div>
                                <div className={styles["right"]}>
                                    <div className={styles["title"]}>{item.title}</div>
                                    <div className={styles["time"]}>{showTime && formatDateTimeLocal(item.published_time)}</div>
                                </div>
                            </LinkOrA>

                        </>
                    )
                })
            }
            <ContentLoadMore loadMore={loadMoreData} hasMore={hasMore} />
        </>
    )
}