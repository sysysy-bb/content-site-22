import LazyImage from "@components/lazy-img";
import styles from "./style.less";
import { appendCreativeIdToHref, getFormattedDate, getScaleImgSrc } from "@utils";
import { trackBiEvent } from "@utils";
import { gtmEvent } from "@utils";
import cls from "classnames";
import LinkOrA from "@components/link-or-a";
import { useEffect } from "react";
interface IProps {
    item: any
    imgDomain: string;
    creativeId: string;
    lang: string;
    showTime: boolean;
    widgetId: string;
}
export default function ResultCard(props: IProps) {

    const { item, imgDomain, creativeId, lang, showTime, widgetId } = props;
    const { title, type, path, published_time, category, id } = item;
    // const [categoryname, setCategoryname] = useState('')
    // type[1.站点内容, 2.search广告]
    const isSelfContent = type === 1;

    // const href = isSelfContent ? `/${id}` : link;
    const href = appendCreativeIdToHref(`/${lang}/${path || id}`, creativeId, widgetId);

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
        <LinkOrA className={cls(styles["result-card"])} path={href} onClick={onContentClick}>
            <div className={styles["img"]}>
                <LazyImage src={getScaleImgSrc(item, imgDomain, '157*131')} alt={title} />
            </div>
            <div className={styles["right"]}>
                <div className={styles["title"]}>{title}</div>
                {
                    showTime && <div className={styles["time"]}>{formatDateTimeLocal(published_time)}</div>
                }
            </div>
        </LinkOrA>
    )
}