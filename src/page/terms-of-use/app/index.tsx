
import { getLocale } from "@utils/locales";
import styles from "./style.less";
import { HeaderPc, HeaderMobile } from "@components";
import { ICategory, IEnvMap, IPolicyAndContact } from "@types";


interface IProps {
	seoPolicyAndContact: IPolicyAndContact
	seoEnvMap: IEnvMap;
	seoCategoryListData: Array<ICategory>;
}

export default function App(props: IProps) {
	const { seoPolicyAndContact, seoEnvMap, seoCategoryListData } = props;
	const { creativeId, lang, theme, isMobile } = seoEnvMap;
	// const { txt } = seoPolicyAndContact;

	var defaultTxt = `<p>By accessing and using this website (briefthenews.com), you agree to be bound by these Terms of Use and our Privacy Policy. All content is provided for informational purposes only and may not be copied, reproduced, or distributed without permission.<br>We reserve the right to modify these terms at any time. Continued use of the site after changes implies acceptance.</p>`;

	const renderContent = () => {

		return (
			<div dangerouslySetInnerHTML={{ __html: defaultTxt || seoPolicyAndContact.txt }} />
		)
	}
	return (
		<>
			<section className={styles['terms-text-info']}>
				{isMobile ? (
					<>
						<HeaderMobile seoEnvMap={seoEnvMap} useMenu={true} seoCategoryListData={seoCategoryListData} seoActiveCategory={""} />
						<div className={styles["terms-text-content-mobile"]}>
							<div className={styles["content-header-mobile"]}>
								{getLocale(lang, "terms_of_use")}
							</div>
							<div className={styles["content-container-mobile"]}>
								{renderContent()}
							</div>
						</div>
					</>
				) : (
					<>
						<HeaderPc logo={theme.logo} seoEnvMap={seoEnvMap} searchResult={""} seoCategoryListData={seoCategoryListData} ActiveCategory={""} />

						<div className={styles["terms-text-content"]}>
							<div className={styles["content-header"]}>
								{getLocale(lang, "terms_of_use")}
							</div>
							{renderContent()}

						</div>
					</>
				)}
			</section>
		</>
	);
}
