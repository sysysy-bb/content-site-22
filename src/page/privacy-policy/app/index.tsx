import { useEffect } from 'preact/hooks';
import { adsComponentsInit } from '@utils';
import { IEnvMap, IPolicyAndContact } from '@types';
import styles from './style.less';


interface IProps {
	seoPolicyAndContact: IPolicyAndContact
	seoEnvMap: IEnvMap;
}

export default function App(props: IProps) {
	const { seoPolicyAndContact, seoEnvMap } = props;
	const { creativeId } = seoEnvMap;
	const { txt } = seoPolicyAndContact;

	const renderContent = () => {
		return (
			<div dangerouslySetInnerHTML={{ __html: txt }} />
		)
	}
    return (
        <section className={styles['text-info']}>
          {renderContent()}
        </section>
    );
}
