
import { ICategory, IEnvMap, IPolicyAndContact } from "@types";
import styles from "./style.less";
import { useEffect } from "preact/hooks";
import { adsComponentsInit } from "@utils";
import { HeaderPc ,HeaderMobile } from "@components";
import { getLocale } from "@utils/locales";

interface IProps {
	seoEnvMap: IEnvMap;
	mainDomain: string;
	seoCategoryListData: Array<ICategory>;
	policyAndContactRes: IPolicyAndContact;
}

export default function App(props: IProps) {
	const { mainDomain, seoEnvMap, seoCategoryListData, policyAndContactRes } = props;
	const { creativeId, theme, isMobile, lang } = seoEnvMap;
	const { logo } = theme || {};
	const { txt } = policyAndContactRes;

	const renderContent = () => {
		return <div dangerouslySetInnerHTML={{ __html: txt }} />;
	}
	return (
		<>
			<section className={styles["about-text-info"]}>
				{isMobile ? (
					<>
						
						<HeaderMobile seoEnvMap={seoEnvMap} useMenu={true} seoCategoryListData={seoCategoryListData} seoActiveCategory={""} />
						<div className={styles["about-text-content"]}>
							<div>
								<h3 className={styles["content-header"]}>
									{getLocale(lang, "about_us")}
								</h3>
							</div>
							<div className={styles["content-container"]}>
								{renderContent()}
							</div>
						</div> 
						
					</>
				) : (
					<>
						<HeaderPc logo={theme.logo} seoEnvMap={seoEnvMap} searchResult={""} seoCategoryListData={seoCategoryListData} ActiveCategory={""} />

						<div className={styles["about-text-content"]}>

							<h3 className={styles["content-header"]}>
								{getLocale(lang, "about_us")}
							</h3>

							<div className={styles["content-container"]}>
								{renderContent()}
							</div>
						</div>
					</>
				)}

			</section>
		</>
	);
}
