import { useEffect, useState } from 'preact/hooks';
import cls from 'classnames';
import { getTimeSincePost, trackBiEvent, gtmEvent, appendCreativeIdToHref, getScaleImgSrc, getFormattedDate } from '@utils';
import styles from './style.less';
import { IContent, IEnvMap } from '@types';
import { LazyImg, LinkOrA } from '@components';

interface IProps {
    content: IContent,
    category: string,
    imgDomain: string,
    creativeId: string,
    seoEnvMap: IEnvMap;
}

export default function ContentTwo(props: IProps) {
    const { content, category, imgDomain, creativeId, seoEnvMap } = props;
    const { widgetId,lang } = seoEnvMap;
    const { id, title, type, path } = content;
    // type[1.站点内容, 2.search广告]
    const isSelfContent = type === 1;

    // const href = isSelfContent ? `/${id}` : link;
    const href = appendCreativeIdToHref(`/${lang}/${path || id}`, creativeId, widgetId);

    const onContentClick = () => {
        if (!isSelfContent) {
            return
        }
        const params = {
            event_name: 'news_click',
            page_id: category
        }
        trackBiEvent('news_click', params);

        // 发送gtm事件: 内容点击事件
        gtmEvent('item_click', {
            event_label: title
        });
    }
    return (
        <LinkOrA path={href} onClick={onContentClick} className={cls(styles["list-item"])}>
            <div className={styles['img']}>
                <LazyImg src={getScaleImgSrc(content, imgDomain, '720*460')} alt={title} />
            </div>
            <div className={styles["cloze"]}>
                <div className={styles["item-content"]}>
                    <div className={styles["tag"]}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="4" height="4" viewBox="0 0 4 4" fill="none">
                            <circle cx="2" cy="2" r="2" fill="white" />
                        </svg>
                        <div className={styles["tag-text"]}>{category}</div>
                    </div>
                    <div className={styles["title"]}>{title}</div>
                </div>
            </div>
        </LinkOrA>
    )
}