import { useEffect, useState } from 'preact/hooks';
import cls from 'classnames';
import { getTimeSincePost, trackBiEvent, gtmEvent, appendCreativeIdToHref, getScaleImgSrc, getFormattedDate } from '@utils';
import styles from './style.less';
import { IContent, IEnvMap } from '@types';
import { LazyImg } from '@components';

interface IProps {
	content: IContent,
	category: string,
	imgDomain: string,
	creativeId: string,
	cardType: string;
	seoEnvMap : IEnvMap;
}
export default function ContentCardMobile(props: IProps) {
	const { content, category, imgDomain, creativeId, cardType, seoEnvMap } = props;
	const { widgetId } = seoEnvMap;
	let { id, title, published_time, type, path } = content;



	// type[1.站点内容, 2.search广告]
	const isSelfContent = type === 1;

	// const href = isSelfContent ? `/${id}` : link;
	const href = appendCreativeIdToHref(`/${path || id}`, creativeId, widgetId);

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

	let size: string

	if (cardType === 'smallImageCard') {
		size = '360*214'
		return (
			<a className={cls(styles['small-image-mobile-card'])} href={href} onClick={onContentClick}>
				<div className={styles['img']}>
					<LazyImg src={getScaleImgSrc(content, imgDomain, size)} alt={title} />
					{
						category ? <span className={styles['image-card-category']}>{category}</span>: null
					}
				</div>
				<div className={styles['content-card-mobile-text-warp']}>
					<div className={styles['title']}>
						{title}
					</div>
					<div className={styles['time']}>
						{
							getFormattedDate(published_time)
						}
					</div>
				</div>
				
			</a>
		);
	} else if (cardType === 'bigImageCard'){
		size = '737*326'
		return (
			<a className={cls(styles['big-image-mobile-card'])} href={href} onClick={onContentClick}>
				<div className={styles['big-image-card-warp']}>
					<LazyImg className={styles['big-image-card-image']} src={getScaleImgSrc(content, imgDomain, size)} alt={title} />
					{
						category ? <span className={styles['image-card-category']}>{category}</span>: null
					}
				</div>
				<div className={styles['big-image-card-mobile-text-warp']}>
					<div className={styles['title']}>
						{title}
					</div>
					<div className={styles['time']}>
						{
							getFormattedDate(published_time)
						}
					</div>
				</div>
			</a>
		)
			
	}
}
