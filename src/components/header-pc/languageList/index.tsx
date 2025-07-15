
import LinkOrA from '@components/link-or-a';
import styles from './style.less';
import { useEffect, useRef } from 'preact/hooks';

interface IProps {
	languageList: Array<any>
	lang: string
	setIsLanguage: (value: boolean) => void;
}


export default function LanguageList(props: IProps) {
	const { languageList, lang, setIsLanguage } = props;
	const languageListRef = useRef<HTMLDivElement>(null);


	useEffect(() => {
		const handleClickOutside = (event: MouseEvent) => {
			if (languageListRef.current && !languageListRef.current.contains(event.target as Node)) {
				setIsLanguage(false);
			}
		};

		document.addEventListener('click', handleClickOutside);

		return () => {
			document.removeEventListener('click', handleClickOutside);
		};
	}, []);


	return (
		<div className={styles["language-list"]} ref={languageListRef}>
			{
				languageList.map(item => {
					return (
						<LinkOrA path={`/${item.code}`} className={`${styles["language-list-item"]} ${item.code === lang ? styles["active"] : ""}`}>{item.name}</LinkOrA>
					)
				})
			}
		</div>
	)
}
