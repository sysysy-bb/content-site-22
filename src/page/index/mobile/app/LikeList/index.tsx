import LazyImage from "@components/lazy-img";
import styles from "./style.less";
import { appendCreativeIdToHref, getFormattedDate, getScaleImgSrc } from "@utils";
import { trackBiEvent } from "@utils";
import { gtmEvent } from "@utils";
import cls from "classnames";
interface IProps {
    item: any
    imgDomain: string;
    creativeId: string;
    lang: string;
    showTime: boolean;
}
export default function LikeList(props: IProps) {

    const { item, imgDomain, creativeId, lang, showTime } = props;
    const { title, type, path, published_time, category,id } = item;
    // type[1.站点内容, 2.search广告]
    const isSelfContent = type === 1;

    // const href = isSelfContent ? `/${id}` : link;
    const href = appendCreativeIdToHref(`/${lang}/${path || id}`, creativeId);

    const onContentClick = () => {
        if (!isSelfContent) {
            return;
        }
        const params = {
            event_name: "news_click",
            page_id: category[0],
        };
        trackBiEvent("news_click", params);

        // 发送gtm事件: 内容点击事件
        gtmEvent("item_click", {
            event_label: title,
        });
    };
    
    return (
        <a className={cls(styles["result-card"])} href={href} onClick={onContentClick}>
            <div className={styles["img"]}>
                <LazyImage src={getScaleImgSrc(item, imgDomain, '157*131')} alt={title} />
            </div>
            <div className={styles["right"]}>
                <div className={styles["title"]}>{title}</div>
                <div className={styles["time"]}>{showTime && getFormattedDate(published_time)}</div>
            </div>
        </a>
    )
}