import { useEffect } from 'preact/hooks';
import { adsComponentsInit } from '@utils';
import { ICategory, IEnvMap, IPolicyAndContact } from '@types';
import styles from './style.less';
import { HeaderPc, HeaderMobile } from '@components';
import { getLocale } from '@utils/locales';


interface IProps {
	seoPolicyAndContact: IPolicyAndContact
	seoEnvMap: IEnvMap;
	seoCategoryListData: Array<ICategory>;
}

export default function App(props: IProps) {
	const { seoPolicyAndContact, seoEnvMap, seoCategoryListData } = props;
	const { creativeId, lang, theme, isMobile } = seoEnvMap;
	const { txt } = seoPolicyAndContact;

	const renderContent = () => {
		return (
			<div dangerouslySetInnerHTML={{ __html: txt }} />
		)
	}
	return (
		<section className={styles['text-info']}>
			{isMobile ? (
				<>

					<HeaderMobile seoEnvMap={seoEnvMap} useMenu={true} seoCategoryListData={seoCategoryListData} seoActiveCategory={""} />
					<section className={styles["text-info"]}>
						<div className={styles["text-content"]}>
							<div className={styles["content-header"]}>{getLocale(lang, 'privacy_policy')}</div>
							<div className={styles["content-container"]}>
								{renderContent()}
							</div>
						</div>
					</section>

				</>
			) : (
				<div className={styles["privacy-policy-content"]}>
					<HeaderPc logo={theme.logo} seoEnvMap={seoEnvMap} searchResult={""} seoCategoryListData={seoCategoryListData} ActiveCategory={""} />

					<section className={styles["text-info"]}>
						<div className={styles["text-content"]}>
							<h2 className={styles["content-header"]}>{getLocale(lang, 'privacy_policy')}</h2>
							{renderContent()}
						</div>
					</section>
				</div>
			)}
		</section>
	);
}
