
import { IEnvMap } from "@types";
import styles from "./style.less";
import { useEffect } from "preact/hooks";
import { adsComponentsInit } from "@utils";

interface IProps {
	seoEnvMap: IEnvMap;
	mainDomain: string;
	seoCategoryListData: Array<string>;
}

export default function App(props: IProps) {
	const { mainDomain, seoEnvMap, seoCategoryListData } = props;
	const { creativeId, theme, isMobile, lang } = seoEnvMap;
	const { logo } = theme || {};

	return (
		<>
			<section className={styles["about-text-info"]}>
				about-us
			</section>
		</>
	);
}
