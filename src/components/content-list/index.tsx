import ContentListPc from './pc';
import ContentListMobile from './mobile';

export default function ContentList(props: any) {
	const { isMobile } = props;
	return (
		isMobile ? <ContentListMobile {...props}/> : <ContentListPc {...props}/>
	)

}
