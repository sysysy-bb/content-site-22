import { useState } from "preact/hooks";
import cls from "classnames";
import styles from "./style.less";
import { IEnvMap } from "@types";

interface IProps {
	seoEnvMap: IEnvMap;
}
export default function Language(props: IProps) {
	const { seoEnvMap } = props;

	const { languageList, lang, imgDomain } = seoEnvMap;
	const [showLanguageModal, setShowLanguageModal] = useState(false);

	let languageIcon: string;
	let languageName: string;
	let languageCode: string;
	languageList.some((item) => {
		if (item.code === lang) {
			languageIcon = item.icon;
			languageName = item.name;
			languageCode = item.code;
			return true;
		}
	});

	const toggleLanguageModal = () => {
		setShowLanguageModal(!showLanguageModal);
	};
	return (
		<section className={cls(styles["language-wrap"])}>
			<div className={styles["language-switch"]} onClick={toggleLanguageModal}>
				<svg
					xmlns="http://www.w3.org/2000/svg"
					width="30"
					height="30"
					viewBox="0 0 30 30"
					fill="none"
				>
					<path
						d="M14.986 0.833313C7.166 0.833313 0.833496 7.17998 0.833496 15C0.833496 22.82 7.166 29.1666 14.986 29.1666C22.8202 29.1666 29.1668 22.82 29.1668 15C29.1668 7.17998 22.8202 0.833313 14.986 0.833313ZM24.8035 9.33331H20.6243C20.1803 7.57893 19.5237 5.8853 18.6693 4.28998C21.2535 5.17965 23.431 6.96992 24.8035 9.33331ZM15.0002 3.72331C16.176 5.42331 17.0968 7.30748 17.706 9.33331H12.2943C12.9035 7.30748 13.8243 5.42331 15.0002 3.72331ZM4.03516 17.8333C3.8085 16.9266 3.66683 15.9775 3.66683 15C3.66683 14.0225 3.8085 13.0733 4.03516 12.1666H8.8235C8.71016 13.1016 8.62516 14.0366 8.62516 15C8.62516 15.9633 8.71016 16.8983 8.8235 17.8333H4.03516ZM5.19683 20.6666H9.376C9.82933 22.4375 10.481 24.1375 11.331 25.71C8.74494 24.8237 6.56638 23.0326 5.19683 20.6666ZM9.376 9.33331H5.19683C6.56638 6.96741 8.74494 5.17626 11.331 4.28998C10.4766 5.8853 9.82006 7.57893 9.376 9.33331ZM15.0002 26.2766C13.8243 24.5766 12.9035 22.6925 12.2943 20.6666H17.706C17.0968 22.6925 16.176 24.5766 15.0002 26.2766ZM18.3152 17.8333H11.6852C11.5577 16.8983 11.4585 15.9633 11.4585 15C11.4585 14.0366 11.5577 13.0875 11.6852 12.1666H18.3152C18.4427 13.0875 18.5418 14.0366 18.5418 15C18.5418 15.9633 18.4427 16.8983 18.3152 17.8333ZM18.6693 25.71C19.5193 24.1375 20.171 22.4375 20.6243 20.6666H24.8035C23.431 23.03 21.2535 24.8203 18.6693 25.71ZM21.1768 17.8333C21.2902 16.8983 21.3752 15.9633 21.3752 15C21.3752 14.0366 21.2902 13.1016 21.1768 12.1666H25.9652C26.1918 13.0733 26.3335 14.0225 26.3335 15C26.3335 15.9775 26.1918 16.9266 25.9652 17.8333H21.1768Z"
						fill="#D4DCE8"
					/>
				</svg>
			</div>
			<div
				class={cls(
					styles["language-slider-background"],
					showLanguageModal ? styles["active"] : ""
				)}
				onClick={toggleLanguageModal}
			/>
			<div className={`${styles["language-slider"]} ${showLanguageModal ? styles["active"] : ""}`}>
				<div className={styles["language-close"]} onClick={toggleLanguageModal}>
					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="24"
						height="24"
						viewBox="0 0 24 24"
						fill="none"
					>
						<path
							d="M19.8453 10.6152H6.94236L12.5795 4.97811C13.03 4.52761 13.03 3.78832 12.5795 3.33781C12.4726 3.23073 12.3457 3.14577 12.2059 3.0878C12.0662 3.02984 11.9164 3 11.7651 3C11.6138 3 11.464 3.02984 11.3243 3.0878C11.1845 3.14577 11.0576 3.23073 10.9507 3.33781L3.3383 10.9502C3.23122 11.0571 3.14626 11.184 3.08829 11.3237C3.03033 11.4635 3.00049 11.6133 3.00049 11.7646C3.00049 11.9159 3.03033 12.0657 3.08829 12.2054C3.14626 12.3451 3.23122 12.4721 3.3383 12.5789L10.9507 20.1913C11.0577 20.2983 11.1846 20.3831 11.3244 20.441C11.4641 20.4989 11.6139 20.5286 11.7651 20.5286C11.9163 20.5286 12.0661 20.4989 12.2058 20.441C12.3456 20.3831 12.4725 20.2983 12.5795 20.1913C12.6864 20.0844 12.7713 19.9574 12.8291 19.8177C12.887 19.678 12.9168 19.5282 12.9168 19.3769C12.9168 19.2257 12.887 19.0759 12.8291 18.9362C12.7713 18.7965 12.6864 18.6695 12.5795 18.5626L6.94236 12.9255H19.8453C20.4807 12.9255 21.0005 12.4057 21.0005 11.7703C21.0005 11.135 20.4807 10.6152 19.8453 10.6152Z"
							fill="#0A0A0A"
						/>
					</svg>
				</div>
				<div className={styles["language-list"]}>
					{languageList.map((item) => {
						return (
							<a
								key={item}
								href={`/${item.code}`}
								className={cls(
									styles["language-item"],
									seoEnvMap.isMobile ? styles["width-item"] : ""
								)}
							>
								<img
									src={`${imgDomain}/image/36*36/${item.icon}`}
									width={36}
									height={36}
									alt={item.name}
								/>
								<h3
									className={cls(
										styles["language-item-name"],
										item.code === lang ? styles["active"] : ""
									)}
								>
									{item.name}
								</h3>
							</a>
						);
					})}
				</div>
			</div>
		</section>
	);
}
