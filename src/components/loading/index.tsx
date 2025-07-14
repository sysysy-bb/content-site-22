import cls from 'classnames';
import styles from './style.less';

interface IProps{
	loading: boolean;
	className?: string;
}
export default function Loading(props: IProps) {
	const { loading, className } = props;
	if (!loading) {
		return null;
	}
	return (
		<section className={cls(styles["loading-wrap"], className)}>
			<div className={styles["loading"]}>
				<div />
				<div />
				<div />
				<div />
				<div />
			</div>
		</section>
	);
}
