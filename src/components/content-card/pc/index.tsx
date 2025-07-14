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
	seoEnvMap: IEnvMap;
}
export default function ContentCardPc(props: IProps) {
	const { content, category, imgDomain, cardType, seoEnvMap } = props;
	const { widgetId, creativeId } = seoEnvMap;

	let { id, title, published_time, type, path, abstract } = content;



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
			<a className={cls(styles['small-image-card'])} href={href} onClick={onContentClick}>
				<div className={styles['img']}>
					<LazyImg src={getScaleImgSrc(content, imgDomain, size)} alt={title} />
					{
						category ? <span className={styles['image-card-category']}>{category}</span>: null
					}
				</div>
				<div className={styles['content-card-pc-text-warp']}>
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
			<a className={cls(styles['big-image-card'])} href={href} onClick={onContentClick}>
				<div className={styles['big-image-card-warp']}>
					<LazyImg className={styles['big-image-card-image']}  src={getScaleImgSrc(content, imgDomain, size)} alt={title} />
					<div className={styles['big-image-card-pc-text-warp']}>
						<div className={styles['time']}>
							{
								getFormattedDate(published_time)
							}
						</div>
						<div className={styles['title']}>
							{title}
						</div>
					</div>
				</div>
			</a>
		)
			
	} else if (cardType === 'textCard'){
		return (
			<a className={cls(styles['text-card'])} href={href} onClick={onContentClick}>
				<div className={styles['text-card-warp']}>
					<div className={styles['time']}>
						{
							getFormattedDate(published_time)
						}
					</div>
					<div className={styles['title']}>
						{title}
					</div>
					<div className={styles['content']}>
						{
							abstract ? abstract : `${title}${title}${title}${title}${title}`
						}
					</div>
				</div>
			</a>
		)
	} 
	
}
