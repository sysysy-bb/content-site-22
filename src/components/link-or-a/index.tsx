
interface IProps {
	useSPA?: boolean;
	path: string;
	children?: any;
	[key: string]: any;
}
export default function LinkOrA(props: IProps) {
	const { useSPA, path, children, ...otherProps } = props;
	return (
		<a
			href={path}
			{...otherProps}>
			{
				children
			}
		</a>
	);
}
