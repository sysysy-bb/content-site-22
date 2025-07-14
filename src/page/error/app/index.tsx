import errorImg from '@assets/images/404.jpg';
import style from './style.less';
export default function App() {

	return (
		<div className={style['error-container']}>
			<img className={style['bg']} src={errorImg}/>
		</div>
	)
}
