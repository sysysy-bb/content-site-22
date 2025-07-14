
import { useState, useEffect } from 'preact/hooks';
import styles from './style.less';

interface  IProps {
}
export default function App(props: IProps) {

	return (
		<section className={styles['index-wrap-pc']}>
			index- pc
		</section>
	)
}
