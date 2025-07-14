import { useEffect } from 'preact/hooks';
import { adsComponentsInit, appendCreativeIdToHref } from '@utils';
import {Footer } from '@components';
import styles from './style.less';
import { IAboutRes, IEnvMap, IPolicyAndContact } from '@types';



interface IProps {
	seoAbout: IAboutRes,
	seoPolicyAndContact: IPolicyAndContact,
	seoEnvMap: IEnvMap;
}

export default function App(props: IProps) {
	const { seoAbout: { body = `<a href="mailto:gamebridgenoreply@gmail.com" target="">gamebridgenoreply@gmail.com</a></p>` }, seoPolicyAndContact, seoEnvMap } = props;
	const { creativeId } = seoEnvMap;

	const renderContent = () => {
		if (seoPolicyAndContact.contact) {
			return (
				<div style={{ paddingTop: 20 }} dangerouslySetInnerHTML={{ __html: seoPolicyAndContact.contact }} />
			)
		}
		return (
			<div dangerouslySetInnerHTML={{ __html: body }} />
		)
	}
    return (
        <section>
			<div className={styles["contact-me-text-info"]}>
				<h2>Contact me</h2>
				<div className={styles["contact-img"]} >
					<a href="/" className={styles["back"]} />
				</div>
				{renderContent()}
			</div>
			<Footer seoEnvMap={seoEnvMap}/>
		</section>
    );
}
