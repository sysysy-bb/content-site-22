import { LinkOrA } from "@components";
import styles from "./style.less";

interface IProps {
    item: any;
    lang: string;
}

export default function Scroll(props: IProps) {
    const { item, lang } = props;
    return (
        <LinkOrA path={`/${lang}/${item.path || item.id}`} className={styles['scroll-item']} >
            <div className={styles["title"]}>
                {item.title}
            </div>
        </LinkOrA>
    )
}