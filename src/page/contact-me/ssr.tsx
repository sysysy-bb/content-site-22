import { renderToString } from 'preact-render-to-string';
import App from './app';
import { getSsrHtml } from '@utils/ssr';
import { IF2eFiles } from '@types';

export default function SSR(env: string, props: any, f2eFiles: IF2eFiles) {
	const content = renderToString(
		<App {...props}/>
	);

	return getSsrHtml(env, 'contact-me', content, props, f2eFiles);
}
