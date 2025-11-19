import Image from "next/image"
import styles from "./avatar.module.css"
interface AvatarProps {
    name: string;
    imageSrc: string;
}

export const Avatar = ({ name, imageSrc }: AvatarProps) => {
    return (
        <ul className={styles.avatar}>
            <li>
                <Image 
                width={32} 
                height={32} 
                src={imageSrc} 
                alt={`Avatar do(a) ${name}`} />
            </li>
            <li>
                @{name}
            </li>
        </ul>
    )
}