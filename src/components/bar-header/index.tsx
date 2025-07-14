import styles from './style.less';

interface IProps{
	headerName: string;
	jumpHref?: string;
}
export default function BarHeader(props: IProps) {
	const { headerName, jumpHref } = props;
	return (
		<div className={styles['text-header']}>
			<h2>
				{headerName}
			</h2>
			{
				jumpHref ? (
					<a href={jumpHref}>All</a>
				) : null
			}
		</div>
	);
}
