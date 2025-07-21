import { LinkOrA } from "@components";
import styles from "./style.less";
import { appendCreativeIdToHref } from "@utils";

interface IProps {
    item: any;
    lang: string;
    creativeId: string;
    widgetId:string;
}

export default function Scroll(props: IProps) {
    const { item, lang,creativeId ,widgetId } = props;
    return (
        <LinkOrA path={appendCreativeIdToHref(`/${lang}/${item.path || item.id}`, creativeId,widgetId)} className={styles['scroll-item']} >
            <div className={styles["title"]}>
                {item.title}
            </div>
        </LinkOrA>
    )
}