import ContentCardPc from './pc';
import ContentCardMobile from './mobile';
import { getSystem } from '@utils';

export default function ContentCard(props: any) {
	const { isMobile } = props;

	return (
		isMobile ? <ContentCardMobile {...props}/> : <ContentCardPc {...props}/>
	)

}
