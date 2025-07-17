import { useEffect } from 'preact/hooks';
import { adsComponentsInit, appendCreativeIdToHref } from '@utils';
import { Footer, HeaderPc,HeaderMobile } from '@components';

import styles from './style.less';
import { IAboutRes, ICategory, IEnvMap, IPolicyAndContact } from '@types';
import { getLocale } from '@utils/locales';



interface IProps {
	seoPolicyAndContact: IPolicyAndContact,
	seoEnvMap: IEnvMap;
	seoCategoryListData: Array<ICategory>;
}

export default function App(props: IProps) {
	const { seoCategoryListData, seoPolicyAndContact, seoEnvMap } = props;
	const { creativeId, isMobile,theme,lang } = seoEnvMap;
	const { txt } = seoPolicyAndContact;
	const renderContent = () => {
		if (seoPolicyAndContact.txt) {
			return (
				<div style={{ paddingTop: 20 }} dangerouslySetInnerHTML={{ __html: txt }} />
			)
		}
		return (
			<div dangerouslySetInnerHTML={{ __html: txt }} />
		)
	}
	return (
		<section className={styles["contact-me-text-info"]}>
			{isMobile ? (
				<>
					<HeaderMobile seoEnvMap={seoEnvMap} useMenu={true} seoCategoryListData={seoCategoryListData} seoActiveCategory={""} />
						<div className={styles["contact-me-text-info"]}>
							<div className={styles["contact-title"]}>
								{getLocale(lang, "contact_us")}
							</div>
							<div className={styles["contact-content"]}>
								{renderContent()}
							</div>
						</div> 
				</>
			) : (
				<>
					<HeaderPc logo={theme.logo} seoEnvMap={seoEnvMap} searchResult={""} seoCategoryListData={seoCategoryListData} ActiveCategory={""} />

					<div className={styles["contact-me-text-info-pc"]}>
						<div className={styles["contact-title"]}>
							{getLocale(lang, "contact_us")}
						</div>
						{renderContent()}
					</div>
				</>
			)}
		</section>
	);
}
